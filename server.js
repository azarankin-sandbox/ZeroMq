const zmq = require('zeromq');
// REQ REP PUSH PULL DEALER ROUTER
const sock = new zmq.socket("push");
run();
async function run(){
    await sock.bind('tcp://127.0.0.1:7000');
    console.log('Server listening on port 7000');
    console.log('Press any key to start sending the jobs');
    process.stdin.once('data', send); //on press enter
}
    //send the job to the workers
async function send(){
console.log('About to send jobs');
for(let i = 0; i < 100; i ++){  //100 jobs
    await sock.send(`send job ${i}`);
    await new Promise(resolve => setTimeout(resolve, 500)); //delay
}
// let i = 0;
// setInterval(function() {
//     console.log("sending work" + i);
//     sock.send("some work" +i);
//     i++
// }, 500);


}