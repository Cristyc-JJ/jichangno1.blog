# 机场No.1 知识图谱（Topic Cluster Graph）

```mermaid
flowchart LR
  WIKI["/wiki/ 机场网络知识库"]

  subgraph C1["01 网络基础知识 (/wiki/network/)"]
    DNS["dns-resolution"]
    TCP["tcp-handshake"]
    TLS["tls-handshake"]
    IP["ipv4-vs-ipv6"]
    RTT["rtt-latency-jitter-loss"]
    HTTP["http-versions"]
    QUIC["quic-protocol"]
    TTFB["ttfb-explained"]
  end

  subgraph C2["02 机场线路技术 (/wiki/routes/)"]
    IPLC["iplc-principles"]
    IEPL["iepl-vs-iplc"]
    BGP["bgp-routing"]
    RELAY["relay-routes"]
    RCMP["route-comparison"]
    RSTAB["route-stability-impact"]
    LOC["/wiki/location/"]
  end

  subgraph C3["03 订阅与代理协议 (/wiki/protocol/)"]
    SUB["subscription-mechanism"]
    NODE["node-parameters"]
    MULT["traffic-multiplier"]
    SUBFIX["subscription-troubleshooting"]
    PLAN["plan-reset-renewal"]
    PROTO["/wiki/protocols/"]
  end

  subgraph C4["04 网络性能与稳定性 (/wiki/performance/)"]
    LOSS["packet-loss"]
    JITTER["network-jitter"]
    POLL["dns-pollution-vs-hijack"]
    DEV["devtools-bottleneck"]
    EVEN["evening-congestion"]
    LAT["/wiki/latency/"]
  end

  subgraph C5["05 客户端与配置原理 (/wiki/clients/)"]
    CVR["clash-verge-principles"]
    TUN["tun-mode-principles"]
    MOB["mobile-vs-desktop-clients"]
    RULES["/wiki/rules/"]
    CDNS["/wiki/dns/"]
  end

  subgraph C6["06 网络安全与隐私 (/wiki/security/)"]
    LEAK["dns-leak"]
    CERT["https-certificates"]
    PRIV["proxy-privacy-boundaries"]
    WIFI["public-wifi-safety"]
  end

  subgraph ACTION["实操、排障与选购决策"]
    CLI["/clients/ 客户端下载"]
    FIX["/fix/ 故障排查"]
    TOOLS["/tools/ 成本计算器"]
    RANK["/ranking/ 十二家榜单"]
    EDGE["/brands/edgenova/ 边缘节点"]
  end

  WIKI --> C1 & C2 & C3 & C4 & C5 & C6

  DNS <--> POLL & LEAK & CDNS
  TLS <--> NODE & CERT
  RTT <--> LOSS & JITTER & LAT
  TTFB <--> DEV & LAT
  QUIC <--> PROTO & MOB

  IPLC <--> IEPL & RCMP & RSTAB
  BGP <--> RELAY & RSTAB
  RSTAB <--> EVEN & LOSS

  SUB <--> NODE & SUBFIX & CVR
  MULT <--> PLAN & TOOLS
  PLAN <--> RANK & EDGE

  CVR <--> TUN & RULES & CDNS & CLI
  TUN <--> LEAK & WIFI
  SUBFIX <--> FIX
```
