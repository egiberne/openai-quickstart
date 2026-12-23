# ai engineering 

Quickstart to OpenAI Engineering.

## Description

It is an introduction to learn the AI Engineering fundatmantal with coding with Open AI library.

## Install

0. Open a CMD terminal

```batch
c:\windows\system32\cmd.exe
```

1. Install the javascript runtime

```batch
curl -O "https://nodejs.org/dist/v26.13.0/node-v26.13.0-x64.msi"
msiexec /i  node-v26.13.0-x64.msi
```

2. Install the module for the web browser

```batch

npm install http-server

```

3. Install the module for AI application

```batch
npm init -y
npm install openai
```

4. Install the module for API server

```batch
npm install express

```
5. Install the module for CORS | Cross-Origine Resource Sharing

```batch
npm install cors
```
6. Install the module for configuration storage

```batch
npm install dotenv
```

## Requirement

1. Set your OpenAI API key

```batch
setx OPENAI_API_KEY="your-key-here"
```

2. Set Javascript ES modules

In *package.json* replace `commonjs` by `module`.

## Structure
1. Create the AI middelware

```batch
echo // AI module > script.js 
```

2. Create the API middleware

```batch
echo // API module > server.js
```

## Usage 


1. Run the API server
```batch
node .\server.js
```

2. Generate the text
Click on the hyperlink, http://localhost:3000/generate\v1?content=HelloWorld

OR 

Click on the button, Generate #1.




