const zmq = require('zeromq');
const sock = new zmq.socket("pull");
run();
async function run(){
    await sock.connect('tcp://127.0.0.1:7000');
    console.log('Connected to server');

    sock.on("message", function(msg) {
        console.log("receive job: %s", msg.toString());
      })
}