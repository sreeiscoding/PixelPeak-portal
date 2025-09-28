@echo off
echo Starting PixelPeak Portal...

echo Installing server dependencies...
cd server
npm install
cd ..

echo Installing client dependencies...
cd client
npm install
cd ..

echo Starting server...
start cmd /k "cd server && npm start"

echo Building client...
cd client
npm run build

echo Starting client preview...
npm run preview
