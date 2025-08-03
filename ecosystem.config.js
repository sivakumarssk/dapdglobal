module.exports = {
    apps: [
      {
        name: 'dapdglobal-client',
        script: 'npx',
        args: 'serve out -l 30018', // Serve the static files on port 3000
        cwd: '.',
        env: {
          NODE_ENV: 'production',
        },
      },
    ],
  };