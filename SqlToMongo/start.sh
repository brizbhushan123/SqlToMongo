
sudo kill -9 $(sudo lsof -t -i:5000)
nodemon server.js