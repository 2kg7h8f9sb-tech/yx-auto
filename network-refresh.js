// 网络切换时刷新策略组连接：切到备用组再切回，配合 disconnect-on-policy-change=true 断开旧连接
var now = Date.now();
var last = parseInt($persistentStore.read("net-refresh-last") || "0", 10);
if (now - last < 30000) { $done(); }
else {
  $persistentStore.write(String(now), "net-refresh-last");
  var group = "国际社交";
  var cur = $config.getSelectedPolicy(group);
  var alt = (cur === "优选线路") ? "可用线路" : "优选线路";
  $config.setSelectPolicy(group, alt);
  setTimeout(function () {
    $config.setSelectPolicy(group, cur);
    $done();
  }, 1000);
}
