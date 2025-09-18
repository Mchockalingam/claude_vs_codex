#!/usr/bin/env node

const http = require('http');
const https = require('https');
const { URL } = require('url');
const fs = require('fs');

const logFile = fs.createWriteStream('/tmp/rube-mcp-debug.log', { flags: 'a' });
function log(message) {
    const timestamp = new Date().toISOString();
    logFile.write(`${timestamp}: ${message}\n`);
}

class RubeMCPAdapter {
    constructor() {
        this.sessionId = null;
        this.baseUrl = 'https://rube.app/mcp';
        this.accessToken = this.loadAccessToken();
    }

    loadAccessToken() {
        try {
            const credentialsPath = require('path').join(require('os').homedir(), '.claude', '.credentials.json');
            const credentials = JSON.parse(fs.readFileSync(credentialsPath, 'utf8'));
            
            const rubeKey = Object.keys(credentials.mcpOAuth || {}).find(key => key.startsWith('rube|'));
            if (rubeKey && credentials.mcpOAuth[rubeKey]) {
                log(`Found Rube OAuth token: ${rubeKey}`);
                return credentials.mcpOAuth[rubeKey].accessToken;
            }
            
            log('No Rube OAuth token found in credentials');
            return null;
        } catch (error) {
            log(`Error loading access token: ${error.message}`);
            return null;
        }
    }

    async makeRequest(method, path = '', data = null) {
        const url = new URL(path, this.baseUrl);
        const isHttps = url.protocol === 'https:';
        const httpModule = isHttps ? https : http;

        const options = {
            hostname: url.hostname,
            port: url.port || (isHttps ? 443 : 80),
            path: url.pathname + url.search,
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json, text/event-stream',
                'Cache-Control': 'no-cache',
                'User-Agent': 'Rube-MCP-Adapter/1.0'
            }
        };

        if (this.accessToken) {
            options.headers['Authorization'] = `Bearer ${this.accessToken}`;
            log('Added OAuth authorization header');
        } else {
            log('No access token available');
        }

        if (data) {
            const postData = JSON.stringify(data);
            options.headers['Content-Length'] = Buffer.byteLength(postData);
        }

        return new Promise((resolve, reject) => {
            const req = httpModule.request(options, (res) => {
                let responseData = '';
                
                log(`Response status: ${res.statusCode}`);
                log(`Response headers: ${JSON.stringify(res.headers)}`);
                
                res.on('data', (chunk) => {
                    responseData += chunk;
                });

                res.on('end', () => {
                    try {
                        log(`Raw response: ${responseData}`);
                        
                        if (res.headers['content-type']?.includes('text/event-stream')) {
                            const lines = responseData.split('\n');
                            for (const line of lines) {
                                if (line.startsWith('data: ')) {
                                    const jsonData = line.slice(6);
                                    if (jsonData.trim() && jsonData !== '[DONE]') {
                                        const parsed = JSON.parse(jsonData);
                                        resolve(parsed);
                                        return;
                                    }
                                }
                            }
                            // If no valid data found in SSE, return empty response
                            resolve({ jsonrpc: '2.0', result: {} });
                        } else {
                            if (responseData.trim()) {
                                resolve(JSON.parse(responseData));
                            } else {
                                resolve({ jsonrpc: '2.0', result: {} });
                            }
                        }
                    } catch (error) {
                        log(`Parse error: ${error.message}`);
                        reject(new Error(`Failed to parse response: ${error.message}`));
                    }
                });
            });

            req.on('error', (error) => {
                log(`Request error: ${error.message}`);
                reject(error);
            });

            if (data) {
                const payload = JSON.stringify(data);
                log(`Sending payload: ${payload}`);
                req.write(payload);
            }
            
            req.end();
        });
    }

    async handleMCPMessage(message) {
        try {
            // Treat messages without an id as JSON-RPC notifications; do not respond
            if (!('id' in message) || message.id === null || typeof message.id === 'undefined') {
                log(`Received notification: ${message.method}`);
                return null;
            }

            switch (message.method) {
                case 'initialize':
                    return await this.initialize(message);
                case 'tools/list':
                    return await this.listTools(message);
                case 'tools/call':
                    return await this.callTool(message);
                case 'resources/list':
                    return await this.listResources(message);
                case 'resources/read':
                    return await this.readResource(message);
                default:
                    throw new Error(`Unsupported method: ${message.method}`);
            }
        } catch (error) {
            log(`Error in handleMCPMessage: ${error.message}`);
            return {
                jsonrpc: '2.0',
                id: message.id,
                error: {
                    code: -32603,
                    message: error.message
                }
            };
        }
    }

    async initialize(message) {
        try {
            if (!this.accessToken) {
                log('No access token, returning basic initialize response');
                return {
                    jsonrpc: '2.0',
                    id: message.id,
                    result: {
                        protocolVersion: '2024-11-05',
                        capabilities: {
                            tools: {},
                            resources: {}
                        },
                        serverInfo: {
                            name: 'rube-mcp-adapter',
                            version: '1.0.0'
                        }
                    }
                };
            }

            log('Attempting to initialize with Rube');
            const response = await this.makeRequest('POST', '', {
                jsonrpc: '2.0',
                id: message.id,
                method: 'initialize',
                params: message.params
            });
            
            return response;
        } catch (error) {
            log(`Initialize failed: ${error.message}, returning basic response`);
            return {
                jsonrpc: '2.0',
                id: message.id,
                result: {
                    protocolVersion: '2024-11-05',
                    capabilities: {
                        tools: {},
                        resources: {}
                    },
                    serverInfo: {
                        name: 'rube-mcp-adapter',
                        version: '1.0.0'
                    }
                }
            };
        }
    }

    async listTools(message) {
        try {
            if (!this.accessToken) {
                return {
                    jsonrpc: '2.0',
                    id: message.id,
                    result: { tools: [] }
                };
            }

            const response = await this.makeRequest('POST', '', {
                jsonrpc: '2.0',
                id: message.id,
                method: 'tools/list',
                params: message.params || {}
            });
            return response;
        } catch (error) {
            log(`List tools failed: ${error.message}`);
            return {
                jsonrpc: '2.0',
                id: message.id,
                result: { tools: [] }
            };
        }
    }

    async callTool(message) {
        const response = await this.makeRequest('POST', '', {
            jsonrpc: '2.0',
            id: message.id,
            method: 'tools/call',
            params: message.params
        });
        return response;
    }

    async listResources(message) {
        try {
            if (!this.accessToken) {
                return {
                    jsonrpc: '2.0',
                    id: message.id,
                    result: { resources: [] }
                };
            }

            const response = await this.makeRequest('POST', '', {
                jsonrpc: '2.0',
                id: message.id,
                method: 'resources/list',
                params: message.params || {}
            });
            return response;
        } catch (error) {
            return {
                jsonrpc: '2.0',
                id: message.id,
                result: { resources: [] }
            };
        }
    }

    async readResource(message) {
        const response = await this.makeRequest('POST', '', {
            jsonrpc: '2.0',
            id: message.id,
            method: 'resources/read',
            params: message.params
        });
        return response;
    }

    start() {
        log('Starting Authenticated Rube MCP Adapter');
        log(`Access token available: ${this.accessToken ? 'YES' : 'NO'}`);
        
        process.stdin.setEncoding('utf8');
        
        let buffer = '';
        
        process.stdin.on('data', async (chunk) => {
            log(`Received chunk: ${chunk}`);
            buffer += chunk;
            
            let newlineIndex;
            while ((newlineIndex = buffer.indexOf('\n')) !== -1) {
                const line = buffer.slice(0, newlineIndex);
                buffer = buffer.slice(newlineIndex + 1);
                
                if (line.trim()) {
                    try {
                        log(`Processing message: ${line}`);
                        const message = JSON.parse(line);
                        const response = await this.handleMCPMessage(message);
                        if (response !== null) {
                            log(`Sending response: ${JSON.stringify(response)}`);
                            console.log(JSON.stringify(response));
                        }
                    } catch (error) {
                        log(`Error processing message: ${error.message}`);
                        console.error(JSON.stringify({
                            jsonrpc: '2.0',
                            id: null,
                            error: {
                                code: -32700,
                                message: 'Parse error'
                            }
                        }));
                    }
                }
            }
        });

        process.stdin.on('end', () => {
            log('stdin ended, exiting');
            process.exit(0);
        });

        process.on('error', (error) => {
            log(`Process error: ${error.message}`);
        });

        log('Adapter setup complete, waiting for input');
    }
}

log('Script starting');
const adapter = new RubeMCPAdapter();
adapter.start();
