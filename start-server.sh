#!/bin/bash

# Kill any existing node processes
pkill -f "simple-server.cjs"

# Start the frontend server
cd /home/thevbgroups/public_html
PORT=8080 nohup node simple-server.cjs > server.log 2>&1 &

# Start the email service
cd /home/thevbgroups/public_html/server
nohup node emailService.js > ../logs/email.log 2>&1 &

echo "Servers started. Check server.log for frontend and logs/email.log for email service." 