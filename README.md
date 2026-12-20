# ai engineering 

Quickstart to OpenAI Engineering.

## Description

It is an introduction to learn the AI Engineering fundatmantal with coding with Open AI library.

## Install

0. Open a CMD terminal 

1. Install the HTTP server runtime

```batch
curl -O "https://nodejs.org/dist/v26.13.0/node-v26.13.0-x64.msi"
msiexec /i  node-v26.13.0-x64.msi
```

2. Install the AI dependencies

```batch
npm init -y
npm install openai
```

3. Install the API dependencies

```batch
npm install express

```
4. Install the Cross-Origine Resource Sharing

```batch
npm install cors
```

## Configure

1. Set your OpenAI API key

```batch
setx OPENAI_API_KEY="your-key-here"
```

2. Set Javascript ES modules

In *package.json* replace `commonjs` by `module`.

## Implementation
1. Create the AI middelware

```batch
echo // AI module > script.js 
```

2. Create the API middleware

```batch
echo // API module > server.js
```

## Usage 


### API module

```batch
node .\server.js
```

Click on the hyperlink, http://localhost:3000/openai?content=HelloWorld

OR 

Click on the button, Generate #1.




