const { PeerServer } = require("peer");
const port = parseInt(process.env.PORT || "9000", 10);
PeerServer({
  port,
  path: "/",
  proxied: true,          // Render/Railway gibi arkasında proxy olan barındırmalar için şart
  key: "peerjs",
  allow_discovery: false,
  concurrent_limit: 200,
});
console.log("PeerServer hazır, port " + port);
