# OpenAI Quickstart

A small learning project that uses the OpenAI API from a Node.js and Express server, with a simple browser-based frontend.


# Feature

## Stack
- **Backend**: Node.js, Express
- **Frontend**: HTML, CSS, Vanilla JavaScript
- **AI**: OpenAI API

## Structure

## Install

### Dependencies

Install [Node.js LTS](https://nodejs.org/), which includes npm. Open Command Prompt in the project directory and install the project dependencies:

```cmd
npm install
```

Create `asset\.env` and add your OpenAI API key and the model name used by both generation endpoints:

```text
API_KEY=your-api-key
AI_MODEL=your-model-name
```

Replace the example values with your own. Keep the API key private; `.env` files are ignored by Git in this project. Both `/generate/v1` and `/generate/v2` use the model specified by `AI_MODEL`.

### Environment

## Usage

Run the following commands from the project directory. In one Command Prompt, start the API server:

```cmd
node .\server.js
```

To use the browser interface, open a second Command Prompt in the project directory. Copy only the frontend files into a temporary folder and serve them locally; this avoids serving the project files and configuration alongside the page:

```cmd
mkdir "%TEMP%\oq-ui"
copy index.html "%TEMP%\oq-ui"
copy index.js "%TEMP%\oq-ui"
npx http-server "%TEMP%\oq-ui" -p 8080 -a 127.0.0.1
```

Open http://localhost:8080. Use **Generate #1** for `/generate/v1`, or submit the form for `/generate/v2`. Keep both terminals running while using the page; press `Ctrl+C` in each terminal to stop the servers.

You can also try either API endpoint directly in a browser:

- http://localhost:3000/generate/v1?content=HelloWorld
- http://localhost:3000/generate/v2?content=HelloWorld

## Contributing

TBD

## License

MIT
