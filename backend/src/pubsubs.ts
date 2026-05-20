// make an http server
// listen to a requrest
// forward it to some other funtion
// process the request in that function
// resume the original request callback

import express, { request } from "express";

const app = express();
app.use(express.json());

const request_id = "request123";

const requests: Record<string, any> = {};

app.get("/", async (req, res) => {
  // hold the request here until it resolves

  await new Promise((resolver, reject) => {
    requests[request_id] = resolver;
  });

  // resolve request_id after 5 secs

  res.send("hello world");
});

setTimeout(() => {
  console.log("inside timeout");
  requests[request_id]();
}, 5000);

app.listen(3003, () => console.log("backend running on port: 3003"));
