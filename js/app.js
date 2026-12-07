/**
 * Minified by jsDelivr using Terser v5.37.0.
 * Original file: /npm/qrcode-generator@1.4.4/qrcode.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,(function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1}))},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}((function(){return qrcode}));

/* Spec parse + auto judgment */
(function (global) {
  function toNum(s) {
    if (s === null || s === undefined || s === "") return null;
    const t = String(s).replace(/,/g, "").replace(/[^\d.+-]/g, " ").trim().split(/\s+/)[0];
    if (t === "" || t === "+" || t === "-") return null;
    const n = Number(t);
    return Number.isFinite(n) ? n : null;
  }

  function judgeOne(value, spec) {
    if (!spec || spec.kind === "unparsed") return "unknown";
    const n = toNum(value);
    if (n === null) return "";
    const eps = 1e-9;
    if (spec.kind === "bilateral" || spec.kind === "unequal" || spec.kind === "range" || spec.kind === "value") {
      if (spec.min != null && n < spec.min - eps) return "NG";
      if (spec.max != null && n > spec.max + eps) return "NG";
      if (spec.kind === "value" && spec.nom != null && Math.abs(n - spec.nom) > eps) return "NG";
      return "OK";
    }
    if (spec.kind === "max") return n <= spec.max + eps ? "OK" : "NG";
    if (spec.kind === "min") return n >= spec.min - eps ? "OK" : "NG";
    return "unknown";
  }

  function judgeValue(value, specs) {
    if (value === null || value === undefined || String(value).trim() === "") return "";
    const upper = String(value).trim().toUpperCase();
    if (upper === "OK" || upper === "NG") return upper;
    const list = (specs || []).filter((s) => s && s.kind !== "unparsed");
    if (!list.length) return "unknown";
    const results = list.map((s) => judgeOne(value, s));
    if (results.some((r) => r === "NG")) return "NG";
    if (results.every((r) => r === "OK")) return "OK";
    if (results.some((r) => r === "OK")) return "OK";
    return "unknown";
  }

  function formatSpec(spec) {
    if (!spec) return "";
    return spec.text || "";
  }


  /* Parse an edited SPEC text (기준정보). Unclear or multi-limit text -> [] (manual). */
  function parseSpecText(text) {
    if (text == null) return [];
    const original = String(text);
    if (/\n/.test(original.trim())) return [];
    const raw = original.replace(/[◈★˹˼「」『』]/g, " ").replace(/[Ø∅ΦФφ]/g, " ").replace(/\s+/g, " ").trim();
    if (!raw) return [];
    const num = "([+-]?\\d+(?:\\.\\d+)?)";
    const unit = "(?:mm|㎜|kgf(?:[·.](?:㎝|cm))?|N\\.m|Nm|N|g|°|㎝|cm)";
    const paren = "(?:\\s*\\([^)]{0,48}\\))?";
    let m;

    function bilateral(n, d) {
      n = +n; d = Math.abs(+d);
      return [{ kind: "bilateral", text, nom: n, min: n - d, max: n + d }];
    }
    function unequal(n, a, b) {
      n = +n; a = +a; b = +b;
      return [{ kind: "unequal", text, nom: n, min: n + Math.min(a, b), max: n + Math.max(a, b) }];
    }

    if ((m = raw.match(new RegExp("^" + num + "\\s*(?:±|\\+/-)\\s*" + num + "(?:\\s*" + unit + ")?(?:\\s+\\S{1,8})?$"))))
      return bilateral(m[1], m[2]);
    if ((m = raw.match(new RegExp("^" + num + "\\s+" + num + "\\s*/\\s*" + num + "$"))))
      return unequal(m[1], m[2], m[3]);
    if ((m = raw.match(new RegExp("^" + num + "\\s+" + num + "\\s+" + num + "$")))) {
      // nom +upper +lower (slash omitted)
      if (/[+-]/.test(m[2]) || /[+-]/.test(m[3])) return unequal(m[1], m[2], m[3]);
    }
    if ((m = raw.match(new RegExp("^" + num + "\\s*~\\s*" + num + "(?:\\s*" + unit + ")?" + paren + "$")))) {
      const a = +m[1], b = +m[2];
      return [{ kind: "range", text, min: Math.min(a, b), max: Math.max(a, b) }];
    }
    if ((m = raw.match(new RegExp("^" + num + "\\s*" + unit + "?" + paren + "\\s*(?:이하|MAX|max)(?:일것)?$"))))
      return [{ kind: "max", text, max: +m[1] }];
    if ((m = raw.match(new RegExp("^" + num + "\\s*" + unit + "?" + paren + "\\s*(?:이상|MIN|min)(?:일것)?$"))))
      return [{ kind: "min", text, min: +m[1] }];
    // Bare torque with a parenthetical unit conversion is an upper limit.
    if ((m = raw.match(new RegExp("^" + num + "\\s*(?:N\\.?\\s*m|N·m|Nm)\\s*\\(\\s*" + num + "\\s*Kgf\\.?\\s*cm\\s*\\)\\s*$", "i"))))
      return [{ kind: "max", text, max: +m[1] }];

    // Prefix/suffix around a single clear limit, e.g. a prefixed plus-minus or a "이상일것" minimum
    const plusMinus = (raw.match(/±|\+\//g) || []).length;
    const tilde = (raw.match(/~/g) || []).length;
    if (plusMinus === 1) {
      m = raw.match(new RegExp(num + "\\s*°?\\s*(?:±|\\+/-)\\s*" + num));
      if (m) return bilateral(m[1], m[2]);
    }
    if (tilde === 1) {
      m = raw.match(new RegExp(num + "\\s*~\\s*" + num));
      if (m) return [{ kind: "range", text, min: Math.min(+m[1], +m[2]), max: Math.max(+m[1], +m[2]) }];
    }
    if ((raw.match(/이하|MAX|max/g) || []).length === 1) {
      m = raw.match(new RegExp(num + "\\s*" + unit + "?" + paren + "\\s*(?:이하|MAX|max)(?:일것)?"));
      if (m) return [{ kind: "max", text, max: +m[1] }];
    }
    const minWords = (raw.match(/이상|MIN|min/g) || []).length;
    if (minWords >= 1 && minWords <= 2) {
      m = raw.match(new RegExp(num + "\\s*" + unit + "?" + paren + "\\s*(?:이상|MIN|min)(?:일것)?"));
      if (m) return [{ kind: "min", text, min: +m[1] }];
    }
    // One-sided drawing tolerance, e.g. 4.4 -0.1 → 4.3~4.4
    if ((m = raw.match(new RegExp("^" + num + "\\s+([+-]" + num + ")$"))))
      return unequal(m[1], 0, m[2]);
    // Drop a trailing side tag and try again so 앞/뒤 variants share one parsed spec.
    if (/[（(]\s*[앞뒤]\s*[）)]$/.test(raw)) {
      const inner = raw.replace(/\s*[（(]\s*[앞뒤]\s*[）)]$/, "").trim();
      if (inner && inner !== raw) {
        const retry = parseSpecText(inner);
        if (retry.length) return retry.map((s) => Object.assign({}, s, { text: text }));
      }
    }
    return [];
  }

  /* ---------- form helpers (내수/유럽, labels, extractor cleanup) ---------- */
  const KNOWN_SAMPLE = new Set(["POS", "N-POS", "앞", "뒤", "좌", "우", "LH", "RH", "LHD", "RHD", "내수", "유럽"]);
  function sfMarket(sf) {
    if (!sf) return "";
    for (const x of [sf.market, sf.variant, sf.sample]) {
      if (x === "내수" || x === "유럽") return x;
    }
    return "";
  }
  function isSpecLikeLabel(text, itemSpec) {
    const t = String(text || "").trim();
    if (!t || KNOWN_SAMPLE.has(t) || /^[A-D]$/.test(t)) return false;
    const spec = String(itemSpec || "").trim();
    if (spec && (t === spec || spec.indexOf(t) >= 0 || t.indexOf(spec) >= 0)) return true;
    if (/^\d/.test(t) && /[±~+\-]|이하|이상|MAX|MIN|kgf|Nm|N\b/.test(t)) return true;
    return false;
  }
  function sfVisible(rec, sf) {
    const m = sfMarket(sf);
    if (!m || !rec || !rec.market) return true;
    const want = rec.market === "europe" ? "유럽" : rec.market === "domestic" ? "내수" : "";
    if (!want) return true;
    return m === want;
  }
  function sfTag(sf, it) {
    const parts = [];
    const spec = (sf && sf.specText) || (it && it.specText) || "";
    const side = (spec.match(/\(?(앞|뒤)\)?/) || [])[1];
    if (side) parts.push(side);
    let sample = String((sf && sf.sample) || "").trim();
    if (isSpecLikeLabel(sample, spec) || sample === "내수" || sample === "유럽") sample = "";
    if (sample) {
      if (/^[A-D]$/.test(sample)) parts.push("시료 " + sample);
      else if (!/^[0-9ØΦФ.]/.test(sample)) parts.push(sample);
    }
    return parts.filter((x, i, a) => a.indexOf(x) === i).join(" · ");
  }
  function formMarkets(form) {
    const s = new Set();
    for (const it of form.items || []) {
      if (it.hidden) continue;
      for (const sf of it.subfields || []) {
        const m = sfMarket(sf);
        if (m) s.add(m);
      }
    }
    return [...s];
  }

  function layoutNotesForItem(it, layouts) {
    if (!layouts || !it.sheet) return [];
    const b = it.id && it.id[0];
    const pack = (layouts[it.building] || (b === "A" || b === "B" ? layouts[b] : null) || {});
    const sh = pack[it.sheet];
    if (!sh || !sh.cells) return [];
    const notes = [];
    for (const cell of sh.cells) {
      if (cell.r < it.startRow || cell.r > it.endRow) continue;
      const v = String(cell.v || "").replace(/\s+/g, " ").trim();
      if (/차종만 해당|만 해당/.test(v)) notes.push(v);
    }
    return notes;
  }

  function normalizeItem(it) {
    for (const sf of it.subfields || []) {
      const first = (sf.rounds && sf.rounds.first) || [];
      if (!first.length && (isSpecLikeLabel(sf.sample, it.specText) || isSpecLikeLabel(sf.variant, it.specText) || !sf.sample)) {
        sf.hidden = true;
        sf.rounds = { first: [], mid: [], last: [] };
      }
    }
    it.subfields = (it.subfields || []).filter((sf) => !sf.hidden);
    // 상/중/하 measurement: use only 상 and 하 (중 is not measured).
    const preOf = (f) => String((f && (f.preprint || f.token)) || "").replace(/[\s:]/g, "");
    for (const sf of it.subfields) {
      for (const rd of ["first", "mid", "last"]) {
        const arr = (sf.rounds && sf.rounds[rd]) || [];
        const pres = arr.map(preOf);
        if (pres.includes("상") && pres.includes("하") && pres.includes("중")) {
          sf.rounds[rd] = arr.filter((f) => preOf(f) !== "중");
          sf._droppedMid = true;
        }
      }
    }
    let lastSample = "";
    const lastSpecByMarket = {};
    let lastFrontBack = "";
    const sideOf = (s) => /뒤/.test(s || "") ? "뒤" : /앞/.test(s || "") ? "앞" : "";
    for (const sf of it.subfields || []) {
      const m = sfMarket(sf);
      if (m && !sf.market) sf.market = m;
      if (sf.variant === "내수" || sf.variant === "유럽") sf.variant = "";
      if (sf.specText) {
        lastSpecByMarket[m || "_"] = sf.specText;
        if (sideOf(sf.specText)) lastFrontBack = sf.specText;
      } else {
        const cand = lastSpecByMarket[m || "_"] || "";
        if (lastFrontBack && cand && sideOf(cand) && sideOf(cand) !== sideOf(lastFrontBack)) sf.specText = lastFrontBack;
        else if (cand) sf.specText = cand;
        else if (lastFrontBack) sf.specText = lastFrontBack;
        if (sf.specText) lastSpecByMarket[m || "_"] = sf.specText;
      }
      if (isSpecLikeLabel(sf.sample, it.specText) || isSpecLikeLabel(sf.variant, it.specText)) {
        if (lastSample) { sf.sample = lastSample; sf.variant = lastSample; }
        else { sf.sample = ""; sf.variant = ""; }
      } else if (sf.sample && !isSpecLikeLabel(sf.sample, it.specText) && sf.sample !== "내수" && sf.sample !== "유럽") {
        lastSample = sf.sample;
      }
    }
    const parsed = (it.specs || []).filter((s) => s && s.kind && s.kind !== "unparsed");
    if (!parsed.length) {
      const p = parseSpecText(it.specText);
      if (p.length) it.specs = p;
    }
  }

  function normalizePack(pack, layouts) {
    if (!pack || pack._normalized) return pack;
    pack._normalized = true;
    const forms = pack.forms || [];
    for (const form of forms) {
      const items = form.items || [];
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        it.building = form.building;
        const notes = layoutNotesForItem(it, layouts);
        if (notes.length) it.notes = Array.from(new Set((it.notes || []).concat(notes)));
        // Split extraction: same name, next item has no spec (e.g. a numeric item whose next row is an empty-spec okng sample).
        const nxt = items[i + 1];
        if (nxt && nxt.name === it.name && nxt.sheet === it.sheet && !it.hidden && !nxt.hidden
            && !(nxt.specText && String(nxt.specText).trim()) && (it.specText && String(it.specText).trim())
            && (nxt.inputType === "okng" || !nxt.specs || !nxt.specs.length)) {
          const from = (it.subfields[0] && it.subfields[0].sample) || "";
          if (/^[A-D]$/.test((from)) === false && it.subfields[0]) {
            const pre = ((((it.subfields[0].rounds || {}).first) || [])[0] || {}).preprint || "";
            if (/^A/.test(pre.replace(/\s/g, ""))) it.subfields[0].sample = "A";
          }
          for (const sf of nxt.subfields || []) {
            if (!sf.sample) {
              const pre = ((((sf.rounds || {}).first) || [])[0] || {}).preprint || "";
              const p = pre.replace(/\s/g, "");
              if (/^B/.test(p)) sf.sample = "B";
              else if (/^A/.test(p)) sf.sample = "A";
            }
            it.subfields.push(sf);
          }
          nxt.hidden = true;
        }
      }
      for (const it of items) if (!it.hidden) normalizeItem(it);
    }
    applyPairLabels(pack);
    splitDivergentItems(pack);
    applyNameOverrides(pack);
    moveGuestItems(pack);
    return pack;
  }


  function labelKey(pre) {
    return String(pre || "").replace(/\s+/g, "").replace(/[:：]/g, "");
  }
  function isPreprintLabel(text) {
    const compact = String(text || "").replace(/\s+/g, "");
    return /^(상|하|중|좌|우|앞|뒤|A|B|C|D|S|A:|B:|상:|하:|좌:|우:|A-좌|B-좌|A-우|B-우)$/.test(compact);
  }
  function specSliceForLabel(text, pre) {
    const lab = labelKey(pre);
    if (!lab || !text) return "";
    const s = String(text);
    const re = /(좌|우|상|하|앞|뒤)\s*[:：]/g;
    const marks = [];
    let m;
    while ((m = re.exec(s))) marks.push({ lab: m[1], at: m.index, end: m.index + m[0].length });
    if (marks.length < 2) return "";
    for (let i = 0; i < marks.length; i++) {
      if (marks[i].lab === lab) {
        const from = marks[i].end;
        const to = i + 1 < marks.length ? marks[i + 1].at : s.length;
        return s.slice(from, to).trim();
      }
    }
    return "";
  }
  function specFingerprint(specs) {
    const list = (specs || []).filter((s) => s && s.kind && s.kind !== "unparsed");
    if (!list.length) {
      const raw = String((specs && specs[0] && specs[0].text) || "").replace(/\s*[（(]\s*[앞뒤]\s*[）)]/g, " ").replace(/\s+/g, " ").trim();
      return "u:" + raw;
    }
    return list.map((s) => [s.kind, s.min, s.max, s.nom].join(",")).join("|");
  }
  function specsForField(it, sf, field, rec) {
    const ovr = rec && rec.specs && rec.specs[it.id];
    const pre = field && (field.preprint || field.token);
    const baseText = ovr != null ? ovr : ((sf && sf.specText) || (it && it.specText) || "");
    const sliced = specSliceForLabel(baseText, pre);
    if (sliced) {
      const p = parseSpecText(sliced);
      return p.length ? p : [];
    }
    if (ovr != null) return parseSpecText(ovr);
    if (sf && sf.specText) {
      const p = parseSpecText(sf.specText);
      if (p.length) return p;
    }
    if (it && it.specs && it.specs.length) {
      const parsed = it.specs.filter((s) => s && s.kind && s.kind !== "unparsed");
      const fps = new Set(parsed.map((s) => specFingerprint([s])));
      if (fps.size <= 1) return parsed.length ? parsed : it.specs;
    }
    return parseSpecText((it && it.specText) || "");
  }
  function applyPairLabels(pack) {
    for (const f of pack.forms || []) {
      for (const it of f.items || []) {
        if (it.hidden || !/직각/.test(it.name || "")) continue;
        for (const sf of it.subfields || []) {
          for (const rd of ["first", "mid", "last"]) {
            const arr = (sf.rounds && sf.rounds[rd]) || [];
            if (arr.length !== 2) continue;
            if (!arr.every((t) => !labelKey(t.preprint || t.token))) continue;
            const sorted = arr.slice().sort((a, b) => (a.c || 0) - (b.c || 0));
            if ((sorted[1].c || 0) - (sorted[0].c || 0) !== 1) continue;
            sorted[0].preprint = "좌";
            sorted[1].preprint = "우";
          }
        }
      }
    }
  }
  function splitDivergentItems(pack) {
    for (const f of pack.forms || []) {
      const items = f.items || [];
      const out = [];
      for (const it of items) {
        if (it.hidden || it._splitDone) { out.push(it); continue; }
        const groups = [];
        let cur = [], curFp = null, curText = it.specText || "";
        let inherited = parseSpecText(it.specText);
        for (const sf of it.subfields || []) {
          const st = String(sf.specText || "").trim();
          let fp;
          if (st) {
            const p = parseSpecText(st);
            const specs = p.length ? p : [{ kind: "unparsed", text: st }];
            fp = specFingerprint(specs);
            if (p.length) inherited = p;
          } else {
            fp = curFp || specFingerprint(inherited);
          }
          if (cur.length && fp !== curFp) {
            groups.push({ subfields: cur, text: curText });
            cur = [];
          }
          if (!cur.length) curText = st || it.specText || "";
          cur.push(sf);
          curFp = fp;
        }
        if (cur.length) groups.push({ subfields: cur, text: curText });
        if (groups.length <= 1) { out.push(it); continue; }
        it._splitDone = true;
        groups.forEach((g, idx) => {
          const first = g.subfields[0];
          const last = g.subfields[g.subfields.length - 1];
          const parsed = parseSpecText(g.text);
          const specs = parsed.length ? parsed : (g.text ? [{ kind: "unparsed", text: g.text }] : (it.specs || []));
          if (idx === 0) {
            it.subfields = g.subfields;
            it.specText = g.text || it.specText;
            it.specs = specs;
            it.startRow = first.row != null ? first.row : it.startRow;
            it.endRow = last.row != null ? last.row : it.endRow;
            out.push(it);
          } else {
            out.push(Object.assign({}, it, {
              id: it.id + "#" + (first.row != null ? first.row : idx),
              name: (g.text || it.name || "").trim() || it.name,
              specText: g.text,
              specs: specs,
              subfields: g.subfields,
              startRow: first.row,
              endRow: last.row,
              _splitOff: true,
              _splitFrom: it.id,
              no: it.no
            }));
          }
        });
      }
      f.items = out;
    }
  }
  function sheetFirstItemRow(formItems, sheetName) {
    let m = Infinity;
    for (const f of (formItems && formItems.forms) || []) {
      for (const it of f.items || []) {
        if (it.sheet === sheetName && it.startRow != null) m = Math.min(m, it.startRow);
      }
    }
    return Number.isFinite(m) ? m : null;
  }

  function dec64(s) {
    return decodeURIComponent(Array.from(atob(s), (c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0")).join(""));
  }
  function applyNameOverrides(pack) {
    const map = {};
    [["QTpOWDRfMQ==", "Tlg0IEFTUydZ"], ["QTpOWDRfMw==", "Tlg0IE1UJ0cg64K07Y+t"], ["QTpOWDRfNA==", "Tlg0IE1UJ0cg7Y+J66m0LCDtj4ntlok="]].forEach(([k, v]) => { map[atob(k)] = dec64(v); });
    for (const f of pack.forms || []) if (map[f.id]) { f._origName = f.name; f.name = map[f.id]; }
  }
  function moveGuestItems(pack) {
    const src = (pack.forms || []).find((f) => f.id === atob("QTpOWDRfNA=="));
    const dst = (pack.forms || []).find((f) => f.id === atob("QTpOWDRfMw=="));
    if (!src || !dst) return;
    for (const it of src.items || []) {
      if (it.hidden || it.guestFormId) continue;
      // Source-sheet block from the first moved item through row 30 ( inclusive of a following one-row spec ).
      const a = it.startRow;
      if (a == null || a < 18 || a > 30) continue;
      it.originFormId = src.id;
      it.guestFormId = dst.id;
      dst.items.push(it);
    }
  }
  function recordHasItemValues(rec, it) {
    if (!rec || !rec.values || !it) return false;
    const vmap = rec.values[it.sheet] || {};
    for (const sf of it.subfields || []) {
      for (const rd of ["first", "mid", "last"]) {
        for (const f of (sf.rounds && sf.rounds[rd]) || []) {
          const v = vmap[f.addr];
          if (v && v.value != null && v.value !== "") return true;
        }
      }
    }
    return false;
  }
  function formItemsFor(form, rec) {
    return (form && form.items || []).filter((it) => {
      if (it.originFormId && it.guestFormId) {
        if (form.id === it.guestFormId) return true;
        if (form.id === it.originFormId) return recordHasItemValues(rec, it);
        return false;
      }
      return !it.hidden;
    });
  }
  function partKey(it) {
    return String((it && it.process) || "").replace(/\s+/g, " ").trim() || "기타";
  }
  function formParts(form, rec) {
    const parts = [], map = new Map();
    for (const it of formItemsFor(form, rec)) {
      const k = partKey(it);
      if (!map.has(k)) { const p = { key: k, name: k, items: [] }; map.set(k, p); parts.push(p); }
      map.get(k).items.push(it);
    }
    return parts;
  }

  global.SpecUtil = { toNum, judgeOne, judgeValue, formatSpec, parseSpecText };
  global.FormUtil = { sfMarket, sfVisible, sfTag, formMarkets, isSpecLikeLabel, normalizePack, layoutNotesForItem, formItemsFor, formParts, partKey, recordHasItemValues, specsForField, isPreprintLabel, labelKey, specSliceForLabel, applyPairLabels, splitDivergentItems, sheetFirstItemRow };
})(window);

/* Data source: local plaintext (PC folder) or encrypted bundle (public site).
   Bundle = AES-GCM(256) with a key from PBKDF2-SHA256(password, salt). */
(function (global) {
  const enc = new TextEncoder();
  const dec = new TextDecoder();

  function b64(bytes) {
    let s = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) s += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    return btoa(s);
  }
  function unb64(str) {
    const bin = atob(str);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function streamBytes(bytes, transform) {
    const stream = new Blob([bytes]).stream().pipeThrough(transform);
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  const gzip = (bytes) => streamBytes(bytes, new CompressionStream("gzip"));
  const gunzip = (bytes) => streamBytes(bytes, new DecompressionStream("gzip"));

  async function deriveKey(password, salt, iter) {
    const base = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", hash: "SHA-256", salt, iterations: iter },
      base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }

  const ITER = 600000;

  async function encryptBundle(password, payloadObj) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(password, salt, ITER);
    const plain = await gzip(enc.encode(JSON.stringify(payloadObj)));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plain));
    return JSON.stringify({ v: 1, alg: "AES-GCM-256", kdf: "PBKDF2-SHA256", iter: ITER, gz: true, salt: b64(salt), iv: b64(iv), ct: b64(ct) });
  }

  async function decryptBundle(password, bundleText) {
    const b = typeof bundleText === "string" ? JSON.parse(bundleText) : bundleText;
    if (!b || b.v !== 1) throw new Error("bundle_format");
    if (b.gz && typeof DecompressionStream === "undefined") throw new Error("browser_too_old");
    const key = await deriveKey(password, unb64(b.salt), b.iter);
    let plain;
    try {
      plain = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(b.iv) }, key, unb64(b.ct)));
    } catch (e) {
      const err = new Error("wrong_password");
      err.code = "wrong_password";
      throw err;
    }
    if (b.gz) plain = await gunzip(plain);
    return JSON.parse(dec.decode(plain));
  }

  const PW_KEY = "patrol.unlock";
  const state = { mode: null, forms: null, layouts: null, templates: {}, password: null };

  async function tryFetchJson(url) {
    try {
      const res = await fetch(url, { cache: "no-cache" });
      if (!res.ok) return null;
      return await res.json();
    } catch (e) { return null; }
  }

  /* Returns { mode: 'local' } or { mode: 'locked', bundle } */
  async function probe() {
    const forms = await tryFetchJson("data/form_items.json");
    if (forms) {
      const layouts = await tryFetchJson("data/layouts.json");
      state.mode = "local";
      FormUtil.normalizePack(forms, layouts);
      state.forms = forms;
      state.layouts = layouts;
      return { mode: "local" };
    }
    const res = await fetch("data/bundle.enc", { cache: "no-cache" }).catch(() => null);
    if (!res || !res.ok) throw new Error("양식 데이터가 없습니다 (data/bundle.enc).");
    const text = await res.text();
    state.mode = "locked";
    state.bundleText = text;
    return { mode: "locked" };
  }

  async function unlock(password, remember) {
    const payload = await decryptBundle(password, state.bundleText);
    FormUtil.normalizePack(payload.forms, payload.layouts);
    state.forms = payload.forms;
    state.layouts = payload.layouts;
    state.templates = payload.templates || {};
    state.mode = "public";
    state.password = password;
    try {
      if (remember) localStorage.setItem(PW_KEY, password);
      else localStorage.removeItem(PW_KEY);
    } catch (e) { /* ignore */ }
    return true;
  }

  function rememberedPassword() {
    try { return localStorage.getItem(PW_KEY) || ""; } catch (e) { return ""; }
  }
  function forget() {
    try { localStorage.removeItem(PW_KEY); } catch (e) { /* ignore */ }
  }

  async function templateBuffer(building) {
    if (state.mode === "public") {
      const t = state.templates[building];
      if (!t) throw new Error("양식 파일이 없습니다.");
      return unb64(t).buffer;
    }
    const b = (state.forms.buildings || []).find((x) => x.id === building);
    if (!b || !b.template) throw new Error("양식 파일 정보가 없습니다.");
    const url = b.template;
    const res = await fetch(url);
    if (!res.ok) throw new Error("양식 파일을 불러오지 못했습니다.");
    return res.arrayBuffer();
  }

  global.DataSource = {
    probe, unlock, rememberedPassword, forget, templateBuffer,
    encryptBundle, decryptBundle, b64, unb64,
    get mode() { return state.mode; },
    get forms() { return state.forms; },
    get layouts() { return state.layouts; },
    get password() { return state.password; }
  };
})(window);

/* IndexedDB: inspections, photos, meta (standards, sync state) */
(function (global) {
  const DB_NAME = "patrol-inspection";
  const DB_VER = 2;
  let _db = null;

  function open() {
    if (_db) return Promise.resolve(_db);
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("records")) {
          const st = db.createObjectStore("records", { keyPath: "id" });
          st.createIndex("byDate", "date", { unique: false });
          st.createIndex("byBuilding", "building", { unique: false });
        }
        if (!db.objectStoreNames.contains("photos")) db.createObjectStore("photos", { keyPath: "id" });
        if (!db.objectStoreNames.contains("meta")) db.createObjectStore("meta", { keyPath: "key" });
      };
      req.onsuccess = () => { _db = req.result; resolve(_db); };
      req.onerror = () => reject(req.error);
    });
  }

  function run(store, mode, fn) {
    return open().then((db) => new Promise((resolve, reject) => {
      const t = db.transaction(store, mode);
      const s = t.objectStore(store);
      let out;
      const r = fn(s);
      if (r && "onsuccess" in r) r.onsuccess = () => { out = r.result; };
      t.oncomplete = () => resolve(out);
      t.onerror = () => reject(t.error);
      t.onabort = () => reject(t.error);
    }));
  }

  const nowIso = () => new Date().toISOString();
  function uuid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    return "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  function newRecord(fields) {
    const t = nowIso();
    return Object.assign({
      id: uuid(),
      kind: "inspection",
      building: "A",
      formId: "",
      date: "",
      inspector: "",
      remark: "",
      status: "draft",
      market: "",
      times: { first: "", mid: "", last: "" },
      signs: { write: "", review: "", approve: "" },
      judgment: "",
      judgments: {},
      values: {},
      remarks: {},
      specs: {},
      issues: {},
      photos: [],
      changes: [],
      deleted: false,
      createdAt: t,
      updatedAt: t,
      syncedAt: ""
    }, fields || {});
  }

  const getRecord = (id) => run("records", "readonly", (s) => s.get(id)).then((r) => r || null);
  const putRecordRaw = (rec) => run("records", "readwrite", (s) => s.put(rec)).then(() => rec);
  function saveRecord(rec) {
    rec.updatedAt = nowIso();
    return putRecordRaw(rec);
  }
  const allRecords = () => run("records", "readonly", (s) => s.getAll()).then((r) => r || []);
  async function listRecords(opts) {
    const rows = (await allRecords()).filter((r) => r.kind === "inspection" && (opts && opts.includeDeleted ? true : !r.deleted));
    rows.sort((a, b) => (b.date + b.updatedAt).localeCompare(a.date + a.updatedAt));
    return rows;
  }
  const deleteRecordHard = (id) => run("records", "readwrite", (s) => s.delete(id));

  function photoId() {
    return "p_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  }
  async function savePhoto(blob, meta) {
    const id = (meta && meta.id) || photoId();
    const rec = Object.assign({ id, blob, createdAt: nowIso(), synced: false }, meta || {}, { id, blob });
    await run("photos", "readwrite", (s) => s.put(rec));
    return id;
  }
  const getPhoto = (id) => run("photos", "readonly", (s) => s.get(id)).then((r) => r || null);
  const allPhotos = () => run("photos", "readonly", (s) => s.getAll()).then((r) => r || []);
  const deletePhoto = (id) => run("photos", "readwrite", (s) => s.delete(id));
  async function markPhotoSynced(id) {
    const p = await getPhoto(id);
    if (!p) return;
    p.synced = true;
    await run("photos", "readwrite", (s) => s.put(p));
  }

  const getMeta = (key, dflt) => run("meta", "readonly", (s) => s.get(key)).then((r) => (r ? r.value : dflt));
  const setMeta = (key, value) => run("meta", "readwrite", (s) => s.put({ key, value }));

  global.PatrolDB = {
    open, uuid, newRecord, getRecord, saveRecord, putRecordRaw, allRecords, listRecords, deleteRecordHard,
    savePhoto, getPhoto, allPhotos, deletePhoto, markPhotoSynced, photoId, getMeta, setMeta
  };
})(window);

/* Google Sheets sync via an Apps Script web app.
   POST text/plain JSON (no CORS preflight). Upsert by id, last updatedAt wins. */
(function (global) {
  const URL_KEY = "patrol.sync.url";
  const PW_KEY = "patrol.sync.pw";
  const ENC_KEY = "patrol.sync.enc";
  const listeners = [];
  const st = { status: "off", pending: 0, lastAt: "", error: "", running: false, timer: null, debounce: null };
  let mem = null;

  function readPlain() {
    let url = "", pw = "";
    try { url = localStorage.getItem(URL_KEY) || ""; pw = localStorage.getItem(PW_KEY) || ""; } catch (e) { /* ignore */ }
    return { url, password: pw };
  }
  function cfg() {
    const p = mem || readPlain();
    return { url: p.url || "", password: p.password || "" };
  }
  function persistPlain(url, password) {
    try {
      if (url) localStorage.setItem(URL_KEY, url.trim()); else localStorage.removeItem(URL_KEY);
      if (password != null) {
        if (password) localStorage.setItem(PW_KEY, password); else localStorage.removeItem(PW_KEY);
      }
    } catch (e) { /* ignore */ }
  }
  function setConfig(url, password) {
    const prev = cfg();
    const next = { url: (url || "").trim(), password: password != null && password !== "" ? password : (url ? prev.password : "") };
    if (!url) next.password = "";
    mem = next;
    persistPlain(next.url, next.password || "");
    const appPw = global.DataSource && DataSource.password;
    if (appPw && next.url && next.password && DataSource.encryptBundle) {
      DataSource.encryptBundle(appPw, { url: next.url, token: next.password }).then((blob) => {
        try {
          localStorage.setItem(ENC_KEY, blob);
          localStorage.removeItem(URL_KEY);
          localStorage.removeItem(PW_KEY);
        } catch (e) { /* ignore */ }
      }).catch(() => {});
    }
    if (!next.url) {
      try { localStorage.removeItem(ENC_KEY); } catch (e) { /* ignore */ }
    }
  }
  function hasOwnPassword() {
    if (mem && mem.password) return true;
    try { return !!(localStorage.getItem(PW_KEY) || localStorage.getItem(ENC_KEY)); } catch (e) { return false; }
  }
  async function hydrate() {
    let blob = "";
    try { blob = localStorage.getItem(ENC_KEY) || ""; } catch (e) { blob = ""; }
    const appPw = global.DataSource && DataSource.password;
    if (blob && appPw && DataSource.decryptBundle) {
      try {
        const o = await DataSource.decryptBundle(appPw, blob);
        mem = { url: o.url || "", password: o.token || o.password || "" };
        return mem;
      } catch (e) { /* keep plain */ }
    }
    mem = readPlain();
    return mem;
  }

  function emit() { for (const fn of listeners) { try { fn(Object.assign({}, st)); } catch (e) { /* ignore */ } } }
  function set(patch) { Object.assign(st, patch); emit(); }
  function onChange(fn) { listeners.push(fn); fn(Object.assign({}, st)); }

  async function call(action, body, override) {
    const c = override || cfg();
    if (!c.url) throw Object.assign(new Error("no_url"), { code: "no_url" });
    const res = await fetch(c.url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(Object.assign({ action, password: c.password, token: c.password }, body || {})),
      redirect: "follow"
    });
    if (!res.ok) throw Object.assign(new Error("http_" + res.status), { code: "http" });
    let data;
    try { data = await res.json(); } catch (e) { throw Object.assign(new Error("bad_response"), { code: "bad_response" }); }
    if (!data || !data.ok) {
      const code = (data && data.error) || "server";
      throw Object.assign(new Error(code), { code });
    }
    return data;
  }

  const isDirty = (r) => !r.syncedAt || (r.updatedAt || "") > r.syncedAt;

  async function countPending() {
    const all = await PatrolDB.allRecords();
    return all.filter(isDirty).length;
  }

  function blobToB64(blob) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(String(fr.result).split(",")[1] || "");
      fr.onerror = reject;
      fr.readAsDataURL(blob);
    });
  }

  /* 3-way merge helpers: base = last server copy this device saw */
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const isObj = (o) => o && typeof o === "object" && !Array.isArray(o);
  function diffPaths(a, b, path, out) {
    if (isObj(a) && isObj(b)) {
      for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diffPaths(a[k], b[k], path.concat(k), out);
    } else if (JSON.stringify(a) !== JSON.stringify(b)) out.push(path);
    return out;
  }
  const getPath = (o, path) => path.reduce((x, k) => (x == null ? undefined : x[k]), o);
  function setPath(o, path, v) {
    let x = o;
    for (let i = 0; i < path.length - 1; i++) { if (!isObj(x[path[i]])) x[path[i]] = {}; x = x[path[i]]; }
    const last = path[path.length - 1];
    if (v === undefined) delete x[last]; else x[last] = clone(v);
  }
  const SKIP = new Set(["updatedAt", "syncedAt", "changes", "judgments", "_baseUpdatedAt"]);
  function merge3(base, local, remote) {
    const paths = diffPaths(base || {}, local, [], []).filter((p) => p.length && !SKIP.has(p[0]));
    const merged = clone(remote);
    for (const p of paths) setPath(merged, p, getPath(local, p));
    const seen = new Set((merged.changes || []).map((c) => c.at + c.key));
    for (const c of local.changes || []) if (!seen.has(c.at + c.key)) (merged.changes = merged.changes || []).push(c);
    if (merged.changes) merged.changes = merged.changes.sort((x, y) => (x.at < y.at ? -1 : 1)).slice(-300);
    return merged;
  }
  const baseKey = (id) => "base:" + id;

  async function pullAll() {
    let pulled = 0;
    let since = await PatrolDB.getMeta("sync.since", "");
    for (let guard = 0; guard < 50; guard++) {
      const out = await call("pull", { since });
      for (const inc of out.records || []) {
        delete inc._baseUpdatedAt;
        const local = await PatrolDB.getRecord(inc.id);
        if (!local) {
          inc.syncedAt = inc.updatedAt;
          await PatrolDB.putRecordRaw(inc); await PatrolDB.setMeta(baseKey(inc.id), inc); pulled++;
          continue;
        }
        if (!isDirty(local)) {
          if ((local.updatedAt || "") >= (inc.updatedAt || "")) { await PatrolDB.setMeta(baseKey(inc.id), inc); continue; }
          inc.syncedAt = inc.updatedAt;
          await PatrolDB.putRecordRaw(inc); await PatrolDB.setMeta(baseKey(inc.id), inc); pulled++;
          continue;
        }
        // local has unsent edits and someone else changed it too -> keep both
        const base = await PatrolDB.getMeta(baseKey(inc.id), null);
        if (base && base.updatedAt === inc.updatedAt) continue; // nothing new from server
        const merged = merge3(base, local, inc);
        merged.updatedAt = new Date().toISOString();
        merged.syncedAt = "";
        await PatrolDB.putRecordRaw(merged); await PatrolDB.setMeta(baseKey(inc.id), inc); pulled++;
      }
      if (out.savedAt) since = out.savedAt;
      await PatrolDB.setMeta("sync.since", since);
      if (!out.more) break;
    }
    return pulled;
  }

  async function pushDirty() {
    let pushed = 0, conflicts = 0;
    const dirty = (await PatrolDB.allRecords()).filter(isDirty);
    for (let i = 0; i < dirty.length; i += 20) {
      const batch = [];
      for (const r of dirty.slice(i, i + 20)) {
        const x = Object.assign({}, r); delete x.syncedAt;
        const base = await PatrolDB.getMeta(baseKey(r.id), null);
        x._baseUpdatedAt = base ? base.updatedAt : "";
        batch.push(x);
      }
      const out = await call("push", { records: batch });
      for (const res of out.results || []) {
        const sent = batch.find((b) => b.id === res.id);
        if (res.status === "conflict") { conflicts++; continue; }
        const local = await PatrolDB.getRecord(res.id);
        if (!local || !sent) continue;
        if (res.status === "saved") {
          pushed++;
          const b = Object.assign({}, sent); delete b._baseUpdatedAt;
          await PatrolDB.setMeta(baseKey(res.id), b);
        }
        if (local.updatedAt === sent.updatedAt) { local.syncedAt = local.updatedAt; await PatrolDB.putRecordRaw(local); }
      }
    }
    return { pushed, conflicts };
  }

  async function syncNow(opts) {
    const c = cfg();
    if (!c.url) { set({ status: "off", pending: await countPending() }); return { skipped: true }; }
    if (!navigator.onLine) { set({ status: "offline", pending: await countPending() }); return { offline: true }; }
    if (st.running) return { busy: true };
    set({ running: true, status: "syncing" });
    let pulled = 0, pushed = 0;
    try {
      // photos first so records never point at missing photos
      const photos = (await PatrolDB.allPhotos()).filter((p) => !p.synced && !p.localOnly && p.blob);
      for (const p of photos) {
        const data = await blobToB64(p.blob);
        await call("putPhoto", { id: p.id, mime: p.blob.type || "image/jpeg", data });
        await PatrolDB.markPhotoSynced(p.id);
      }
      pulled += await pullAll();
      for (let round = 0; round < 3; round++) {
        const r = await pushDirty();
        pushed += r.pushed;
        if (!r.conflicts) break;
        pulled += await pullAll();   // merge what others saved, then try again
      }
      const now = new Date().toISOString();
      set({ running: false, status: "ok", lastAt: now, error: "", pending: await countPending() });
      if (pulled) for (const fn of pulledHooks) { try { fn(pulled); } catch (e) { /* ignore */ } }
      return { pushed, pulled };
    } catch (err) {
      const code = err.code || "";
      const status = code === "unauthorized" || code === "no_password_set" ? "auth" : (!navigator.onLine ? "offline" : "error");
      set({ running: false, status, error: code || String(err.message || err), pending: await countPending().catch(() => 0) });
      return { error: code || String(err) };
    }
  }

  const pulledHooks = [];
  function onPulled(fn) { pulledHooks.push(fn); }

  async function fetchPhoto(id) {
    const c = cfg();
    if (!c.url || !/^p_[a-z0-9_]+$/.test(id)) return null;
    try {
      const out = await call("getPhoto", { id });
      if (!out.data) return null;
      const bin = atob(out.data);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const blob = new Blob([bytes], { type: out.mime || "image/jpeg" });
      await PatrolDB.savePhoto(blob, { id, synced: true });
      await PatrolDB.markPhotoSynced(id);
      return blob;
    } catch (e) { return null; }
  }

  async function test(url, password) {
    return call("ping", {}, { url: url.trim(), password: password || cfg().password });
  }

  function schedule() {
    clearTimeout(st.debounce);
    st.debounce = setTimeout(() => syncNow(), 5000);
    countPending().then((n) => set({ pending: n }));
  }

  async function start() {
    await hydrate();
    syncNow();
    clearInterval(st.timer);
    st.timer = setInterval(() => syncNow(), 60000);
    window.addEventListener("online", () => syncNow());
    window.addEventListener("offline", () => set({ status: "offline" }));
  }


  const PUBLIC_APP = "https://hsk0631-commits.github.io/patrol-check/";
  function b64url(str) {
    return btoa(unescape(encodeURIComponent(str))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function unb64url(s) {
    s = String(s || "").replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    return decodeURIComponent(escape(atob(s)));
  }
  function exportPayload() {
    const c = cfg();
    if (!c.url) return "";
    return PUBLIC_APP + "#/sync?c=" + b64url(JSON.stringify({ v: 1, url: c.url, token: c.password || "" }));
  }
  function importPayload(raw) {
    const o = JSON.parse(unb64url(raw));
    if (!o || !o.url) throw new Error("bad_payload");
    return { url: o.url, password: o.token || o.password || "" };
  }

  global.Sync = { merge3, cfg, setConfig, hasOwnPassword, onChange, onPulled, syncNow, schedule, start, fetchPhoto, test, isDirty, call, hydrate, importPayload, exportPayload, PUBLIC_APP };
})(window);

/* Excel-faithful HTML print renderer */
(function (global) {
  function colLetter(n) {
    let s = "";
    while (n > 0) {
      const m = (n - 1) % 26;
      s = String.fromCharCode(65 + m) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }
  function addrOf(r, c) { return colLetter(c) + r; }

  function borderCss(spec, scale) {
    if (!spec) return "none";
    const [style, color] = String(spec).split(":");
    const col = "#" + (color || "000000");
    const S = scale || 1;
    const w = (pt) => (pt * S).toFixed(3) + "pt";
    const map = {
      thin: w(0.75) + " solid",
      hair: w(0.5) + " solid",
      dotted: w(0.5) + " dotted",
      dashed: w(0.75) + " dashed",
      medium: w(1.5) + " solid",
      thick: w(2.25) + " solid",
      double: w(3) + " double",
      mediumDashed: w(1.5) + " dashed",
      dashDot: w(0.75) + " dashed",
      mediumDashDot: w(1.5) + " dashed",
      slantDashDot: w(0.8) + " dashed"
    };
    const st = map[style] || (w(0.5) + " solid");
    return st + " " + col;
  }

  function fontFamily(name) {
    // Single quotes only — double quotes would break the HTML style="..." attribute.
    // Windows 인쇄는 원본과 같이 맑은 고딕을 우선 사용한다.
    return "'Malgun Gothic','맑은 고딕','NanumGothic','Noto Sans CJK KR',sans-serif";
  }

  function injectTime(text, times) {
    if (!text) return text;
    const map = [
      ["초물", times.first],
      ["중물", times.mid],
      ["종물", times.last]
    ];
    let out = text;
    for (const [label, t] of map) {
      if (!t) continue;
      // 초물[      :      ]  or 초물[  :  ]
      const re = new RegExp(label + "\\[\\s*:?\\s*\\]", "g");
      if (re.test(out)) {
        out = out.replace(re, label + "[ " + t + " ]");
      } else if (out.indexOf(label) >= 0 && out.indexOf("[") >= 0) {
        out = out.replace(/(\[\s*)\s*:\s*(\s*\])/, "$1 " + t + " $2");
      }
    }
    // leftover empty time slot like "[        :        ]"
    return out;
  }

  function cellDisplay(cell, sheetName, fill) {
    const addr = addrOf(cell.r, cell.c);
    const key = sheetName + "!" + addr;
    const entered = fill.values[key];
    let base = cell.v || "";
    if (fill.overrides && fill.overrides.length && typeof base === "string") {
      const trimmed = base.trim();
      for (const o of fill.overrides) {
        if (cell.r >= o.r1 && cell.r <= o.r2 && trimmed === o.from) { base = o.to; break; }
      }
    }
    if (cell.f && !entered) {
      // TODAY formula → use record date if this is a date cell
      if (/TODAY/i.test(cell.f) && fill.date) return fill.date;
    }
    if (!fill.layoutOnly && fill.dateCells && fill.dateCells.has(key) && fill.date) {
      base = fill.date;
      if (entered == null) return base;
    }
    if (fill.judgmentCells && fill.judgmentCells.has(key) && fill.judgments[sheetName]) {
      if (entered == null) return fill.judgments[sheetName];
    }
    if (fill.signCells) {
      const role = fill.signCells[key];
      if (role && fill.signs && fill.signs[role] && entered == null) return fill.signs[role];
    }
    if (base && /초물|중물|종물/.test(base)) {
      base = injectTime(base, fill.times || {});
    }
    const remark = fill.remarks[key];
    if (remark != null && remark !== "") {
      return base ? String(base) + "\n" + remark : String(remark);
    }
    const ev = (entered == null || entered === "") ? "" : ((typeof entered === "object") ? (entered.value ?? "") : entered);
    const injected = (fill.preprints && fill.preprints[key]) || "";
    const compact = String(base || "").replace(/\s+/g, "");
    const labelOf = (s) => (typeof FormUtil !== "undefined" && FormUtil.isPreprintLabel) ? (FormUtil.isPreprintLabel(s) || FormUtil.isPreprintLabel(String(s || "").replace(/\s+/g, ""))) : /^(상|하|중|좌|우|앞|뒤|A|B|C|D|S|A:|B:|상:|하:|좌:|우:|A-좌|B-좌|A-우|B-우)$/.test(String(s || "").replace(/\s+/g, ""));
    const baseLabel = labelOf(compact) ? String(base).replace(/\s+$/, "") : "";
    const lab = baseLabel || (labelOf(injected) ? injected : "");
    if ((ev === "" || ev == null) && !entered) return base;
    if ((ev === "" || ev == null) && lab) return { label: lab, value: "", preprint: true };
    if (lab) return { label: lab, value: ev, preprint: true };
    if (ev === "" || ev == null) return base;
    if (!base) return String(ev);
    return String(ev);
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function valueFontPt(st, cellHmm, scale) {
    const base = ((st && st.font && st.font.size) || 11) * (scale || 1);
    const avail = (cellHmm || 0) * 2.83465 - base * 1.2 - 1.5;
    if (avail < base * 1.2) return base;
    return Math.max(base * 1.6, Math.min(base * 2.7, avail * 0.88));
  }
  function cellInnerHtml(display, st, cellHmm, scale) {
    if (display && typeof display === "object" && display.preprint) {
      const lab = escapeHtml(display.label || "");
      const val = escapeHtml(String(display.value ?? ""));
      const vp = valueFontPt(st, cellHmm, scale);
      const num = val ? `<span class="xl-num" style="font-size:${vp}pt">${val}</span>` : "";
      return `<div class="xl-stack"><span class="xl-lab">${lab}</span>${num}</div>`;
    }
    return escapeHtml(display == null ? "" : String(display)).replace(/\n/g, "<br>");
  }

  function styleAttr(st, cell, display, scale) {
    if (!st) st = { font: {}, border: {}, align: {} };
    const f = st.font || {};
    const a = st.align || {};
    const S = scale || 1;
    const parts = [];
    parts.push("font-family:" + fontFamily(f.name));
    if (f.size) parts.push("font-size:" + (f.size * S) + "pt");
    if (f.bold) parts.push("font-weight:700");
    if (f.italic) parts.push("font-style:italic");
    if (f.underline) parts.push("text-decoration:underline");
    if (f.color) parts.push("color:#" + f.color);
    else parts.push("color:#000");
    if (st.fill && st.fill.color) parts.push("background:#" + st.fill.color);
    const b = st.border || {};
    parts.push("border-left:" + borderCss(b.left, S));
    parts.push("border-right:" + borderCss(b.right, S));
    parts.push("border-top:" + borderCss(b.top, S));
    parts.push("border-bottom:" + borderCss(b.bottom, S));
    const h = a.h || "general";
    if (h === "center") parts.push("text-align:center");
    else if (h === "right") parts.push("text-align:right");
    else if (h === "left") parts.push("text-align:left");
    else parts.push("text-align:center");
    const v = a.v || "center";
    if (v === "top") parts.push("vertical-align:top");
    else if (v === "bottom") parts.push("vertical-align:bottom");
    else parts.push("vertical-align:middle");
    parts.push("white-space:" + (a.wrap ? "pre-wrap" : "pre"));
    parts.push("overflow:hidden");
    parts.push("word-break:break-word");
    parts.push("box-sizing:border-box");
    parts.push("padding:0");
    parts.push("line-height:1");
    parts.push("margin:0");
    if (a.rot) {
      // Excel textRotation 255 = stacked; 90 = vertical
      if (a.rot === 255) {
        parts.push("writing-mode:vertical-rl");
        parts.push("text-orientation:upright");
        parts.push("letter-spacing:0");
      } else if (a.rot === 90 || a.rot === 180) {
        parts.push("writing-mode:vertical-rl");
        parts.push("transform:rotate(180deg)");
      }
    }
    return parts.join(";");
  }

  function computeScale(layout) {
    const pr = layout.print || {};
    const cols = layout.cols || [];
    const rows = layout.rows || [];
    const contentW = cols.reduce((s, c) => s + (c.hidden ? 0 : c.mm || 0), 0);
    const contentH = rows.reduce((s, r) => s + (r.hidden ? 0 : r.mm || 0), 0);
    const m = pr.marginsMm || {};
    const pageW = 210, pageH = 297;
    const availW = pageW - (m.left || 0) - (m.right || 0);
    const availH = pageH - (m.top || 0) - (m.bottom || 0);
    let scaleX, scaleY;
    const excelScale = pr.excelScale;
    const excelOff = pr.excelOffsetMm;
    const excelTbl = pr.excelTableMm;
    if (excelScale) {
      // Measured from Excel's own PDF (COM ExportAsFixedFormat) so Edge print matches the printed sheet.
      scaleX = (excelTbl && excelTbl.scaleX) ? excelTbl.scaleX : excelScale;
      scaleY = (excelTbl && excelTbl.scaleY) ? excelTbl.scaleY : excelScale;
    } else if (pr.fitToPage) {
      scaleX = scaleY = Math.min(availW / Math.max(contentW, 0.1), availH / Math.max(contentH, 0.1));
    } else {
      scaleX = scaleY = (pr.scale || 100) / 100;
    }
    return {
      scale: scaleX, scaleX, scaleY, contentW, contentH, availW, availH, pageW, pageH, m,
      centerH: !!pr.centerH, centerV: !!pr.centerV,
      excelOff: excelOff || null
    };
  }

  function addrRC(r, c) { return colLetter(c) + r; }

  function formForSheet(record, formItems, sheetName) {
    if (record.formId) {
      const exact = (formItems.forms || []).find((f) => f.id === record.formId);
      if (exact) return exact;
    }
    const forms = (formItems.forms || []).filter((f) => f.building === record.building && f.sheets.includes(sheetName));
    return forms[0] || null;
  }

  /* Effective spec overrides recorded on this inspection (spec in force at the time). */
  function specOverrides(record, form, sheetName) {
    const out = [];
    const specs = record.specs || {};
    if (!form) return out;
    for (const it of form.items || []) {
      if (it.sheet !== sheetName) continue;
      const to = specs[it.id];
      if (to == null || to === "" || to === it.specText) continue;
      out.push({ r1: it.startRow, r2: it.endRow, from: String(it.specText || "").trim(), to: String(to) });
    }
    return out;
  }

  function allowedMarketAddrs(record, form, sheetName) {
    if (!form || !record || typeof FormUtil === "undefined") return null;
    let any = false;
    const allow = new Set();
    for (const it of form.items || []) {
      if (it.hidden || it.sheet !== sheetName) continue;
      for (const sf of it.subfields || []) {
        if (FormUtil.sfMarket(sf) || sf._droppedMid) any = true;
        if (!FormUtil.sfVisible(record, sf)) continue;
        for (const rd of ["first", "mid", "last"]) {
          for (const f of (sf.rounds && sf.rounds[rd]) || []) if (f.addr) allow.add(f.addr);
        }
      }
      if (it.remarkCell) allow.add(it.remarkCell);
    }
    return any ? allow : null;
  }

  function buildFill(record, formItems, sheetName) {
    const fill = {
      date: record.date || "",
      times: record.times || {},
      signs: Object.assign({}, record.signs || {}),
      judgments: record.judgments || {},
      values: {},
      remarks: {},
      dateCells: new Set(),
      judgmentCells: new Set(),
      signCells: {},
      overrides: [],
      layoutOnly: !!(record && record.layoutOnly)
    };
    if (!fill.signs.write && record.inspector) fill.signs.write = record.inspector;
    const form = formForSheet(record, formItems, sheetName);
    if (form && form.header && form.sheets[0] === sheetName) {
      const h = form.header;
      if (h.date && h.date.addr) fill.dateCells.add(sheetName + "!" + h.date.addr);
      if (h.judgment && h.judgment.addr) fill.judgmentCells.add(sheetName + "!" + h.judgment.addr);
      const roles = [["write", h.signWrite], ["review", h.signReview], ["approve", h.signApprove]];
      for (const [role, pos] of roles) {
        if (!pos) continue;
        const r = Array.isArray(pos) ? pos[0] : pos.r;
        const c = Array.isArray(pos) ? pos[1] : pos.c;
        if (!r || !c) continue;
        fill.signCells[sheetName + "!" + addrRC(r + 2, c)] = role;
      }
    }
    if (!fill.layoutOnly) fill.overrides = specOverrides(record, form, sheetName);
    const allowed = allowedMarketAddrs(record, form, sheetName);
    const vmap = (record.values && record.values[sheetName]) || {};
    for (const [addr, val] of Object.entries(vmap)) {
      if (allowed && !allowed.has(addr)) continue;
      fill.values[sheetName + "!" + addr] = val;
    }
    fill.preprints = {};
    if (form) {
      const items = (typeof FormUtil !== "undefined" && FormUtil.formItemsFor) ? FormUtil.formItemsFor(form, record) : (form.items || []);
      const seen = new Set();
      for (const it of items) {
        if (!it || it.sheet !== sheetName) continue;
        for (const sf of it.subfields || []) {
          for (const rd of ["first", "mid", "last"]) {
            for (const f of (sf.rounds && sf.rounds[rd]) || []) {
              if (!f || !f.addr || seen.has(f.addr)) continue;
              const lab = String(f.preprint || f.token || "").replace(/\s+$/, "");
              if (!lab) continue;
              fill.preprints[sheetName + "!" + f.addr] = lab;
              seen.add(f.addr);
            }
          }
        }
      }
    }
    const rmap = (record.remarks && record.remarks[sheetName]) || {};
    for (const [addr, val] of Object.entries(rmap)) {
      fill.remarks[sheetName + "!" + addr] = val;
    }
    return fill;
  }

  function renderSheet(layout, fill) {
    const info = computeScale(layout);
    const SX = info.scaleX || info.scale;
    const SY = info.scaleY || info.scale;
    const S = SX;
    const minR = layout.minRow, maxR = layout.maxRow, minC = layout.minCol, maxC = layout.maxCol;
    const styles = layout.styles || [];
    const starts = new Map();
    for (const cell of layout.cells) starts.set(cell.r + "," + cell.c, cell);
    const covered = new Set();
    for (const cell of layout.cells) {
      const rs = cell.rs || 1, cs = cell.cs || 1;
      for (let r = cell.r; r < cell.r + rs; r++) {
        for (let c = cell.c; c < cell.c + cs; c++) {
          if (r !== cell.r || c !== cell.c) covered.add(r + "," + c);
        }
      }
    }
    const colW = {};
    (layout.cols || []).forEach((c) => { colW[c.i] = c; });
    const rowH = {};
    (layout.rows || []).forEach((r) => { rowH[r.i] = r; });

    let colsHtml = "<colgroup>";
    for (let c = minC; c <= maxC; c++) {
      const w = (colW[c] && !colW[c].hidden) ? colW[c].mm * SX : 0;
      colsHtml += `<col style="width:${w}mm">`;
    }
    colsHtml += "</colgroup>";

    let body = "";
    for (let r = minR; r <= maxR; r++) {
      const h = (rowH[r] && !rowH[r].hidden) ? rowH[r].mm * SY : 0;
      if (rowH[r] && rowH[r].hidden) continue;
      body += `<tr style="height:${h}mm">`;
      for (let c = minC; c <= maxC; c++) {
        if (colW[c] && colW[c].hidden) continue;
        if (covered.has(r + "," + c)) continue;
        const cell = starts.get(r + "," + c) || { r, c, s: 0 };
        const st = styles[cell.s] || styles[0];
        const text = cellDisplay(cell, layout.name, fill);
        const rs = cell.rs || 1, cs = cell.cs || 1;
        const span = (rs > 1 ? ` rowspan="${rs}"` : "") + (cs > 1 ? ` colspan="${cs}"` : "");
        let cellHmm = 0;
        for (let rr = r; rr < r + rs; rr++) {
          if (rowH[rr] && !rowH[rr].hidden) cellHmm += (rowH[rr].mm || 0) * SY;
        }
        const escaped = cellInnerHtml(text, st, cellHmm, (SX + SY) / 2);
        body += `<td${span} style="${styleAttr(st, cell, text, (SX + SY) / 2)}">${escaped}</td>`;
      }
      body += "</tr>";
    }

    const m = info.m;
    const tableW = info.contentW * SX;
    const tableH = info.contentH * SY;
    let padL, padR, padT, padB;
    if (info.excelOff) {
      padL = info.excelOff.left || 0;
      padT = info.excelOff.top || 0;
      padR = info.excelOff.right || 0;
      padB = info.excelOff.bottom || 0;
    } else {
      const leftoverW = Math.max(0, info.availW - tableW);
      const leftoverH = Math.max(0, info.availH - tableH);
      padL = (m.left || 0) + (info.centerH ? leftoverW / 2 : 0);
      padR = (m.right || 0) + (info.centerH ? leftoverW / 2 : leftoverW);
      padT = (m.top || 0) + (info.centerV ? leftoverH / 2 : 0);
      padB = (m.bottom || 0) + (info.centerV ? leftoverH / 2 : leftoverH);
    }
    const html = `
<section class="print-page" data-sheet="${layout.name.replace(/"/g, "")}">
  <div class="print-sheet" style="padding:${padT}mm ${padR}mm ${padB}mm ${padL}mm;box-sizing:border-box;width:210mm;height:297mm;print-color-adjust:exact;-webkit-print-color-adjust:exact;">
    <div class="print-scale" style="width:${tableW}mm;height:${tableH}mm;overflow:hidden;">
      <table class="xl-sheet" style="width:${tableW}mm;height:${tableH}mm;border-collapse:collapse;table-layout:fixed;border-spacing:0;print-color-adjust:exact;-webkit-print-color-adjust:exact;">
        ${colsHtml}${body}
      </table>
    </div>
  </div>
</section>`;
    return { html, info };
  }

  function cropLayout(layout, items, headerTo) {
    if (!layout || !items || !items.length) return layout;
    const keep = new Set();
    let itemStart = Infinity;
    for (const it of items) {
      const a = it.startRow, b = it.endRow || a;
      if (a == null) continue;
      itemStart = Math.min(itemStart, a);
      for (let r = a; r <= b; r++) keep.add(r);
    }
    if (headerTo == null || !Number.isFinite(headerTo)) headerTo = itemStart;
    if (!Number.isFinite(headerTo)) return layout;
    const keepRow = (r) => r < headerTo || keep.has(r);
    const rows = (layout.rows || []).map((r) => keepRow(r.i) ? r : Object.assign({}, r, { hidden: true }));
    const cells = (layout.cells || []).filter((c) => keepRow(c.r));
    const maxRow = Math.max(headerTo - 1, ...keep);
    return Object.assign({}, layout, { cells, rows, maxRow });
  }
  function sheetsForRecord(form, rec) {
    const names = (form && form.sheets) ? form.sheets.slice() : [];
    if (typeof FormUtil !== "undefined" && form) {
      for (const it of FormUtil.formItemsFor(form, rec)) {
        if (it.sheet && names.indexOf(it.sheet) < 0) names.push(it.sheet);
      }
    }
    return names;
  }
  function renderRecord(record, formItems, layouts, sheetNames) {
    const building = record.building;
    const pack = layouts[building] || {};
    const form = record.formId && formItems && (formItems.forms || []).find((f) => f.id === record.formId);
    const names = sheetNames || (form ? sheetsForRecord(form, record) : Object.keys(pack));
    let html = "";
    const metas = [];
    for (const name of names) {
      let layout = pack[name];
      if (!layout) continue;
      if (form && form.sheets && form.sheets.indexOf(name) < 0 && typeof FormUtil !== "undefined") {
        const extras = FormUtil.formItemsFor(form, record).filter((it) => it.sheet === name);
        if (extras.length) {
          const headerTo = (typeof FormUtil.sheetFirstItemRow === "function") ? FormUtil.sheetFirstItemRow(formItems, name) : null;
          layout = cropLayout(layout, extras, headerTo);
        }
      }
      const fill = buildFill(record, formItems, name);
      // also map signs onto header cells if we can find 작성/검토/승인 label right-cells from layout.header
      const h = layout.header || {};
      if (h.signWrite) {
        // signWrite is [r,c] of the label; value is typically the cell below the "작성" header (row+2 in the 2-row header)
        // We fill the merged box under 작성/검토/승인 — those cells are empty in the template.
      }
      const out = renderSheet(layout, fill);
      html += out.html;
      metas.push({ sheet: name, ...out.info });
    }
    return { html, metas };
  }

  global.PrintEngine = { renderSheet, renderRecord, computeScale, colLetter, addrOf, buildFill, injectTime, formForSheet, specOverrides, addrRC, allowedMarketAddrs, sheetsForRecord, cropLayout };
})(window);

/* Fill the original xlsx template and download */
(function (global) {
  async function loadTemplate(building) {
    const buf = await DataSource.templateBuffer(building);
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load(buf);
    return wb;
  }

  function setCell(ws, addr, value) {
    if (!addr || value == null || value === "") return;
    const cell = ws.getCell(addr);
    // keep style; only set value
    cell.value = value;
  }

  function injectTimeText(existing, times) {
    if (typeof existing !== "string") return existing;
    return PrintEngine.injectTime(existing, times || {});
  }

  function labelOf(text) {
    const s = String(text || "").replace(/\n/g, " ").trim();
    if (typeof FormUtil !== "undefined" && FormUtil.isPreprintLabel) return FormUtil.isPreprintLabel(s) || FormUtil.isPreprintLabel(s.replace(/\s+/g, ""));
    return /^(상|하|중|좌|우|앞|뒤|A|B|C|D|S)\s*:?\s*$/.test(s) || /^(A-좌|B-좌|A-우|B-우)$/.test(s);
  }
  function fillValue(cell, ev, injected) {
    const prev = cell.value;
    let lab = "";
    if (typeof prev === "string" && labelOf(prev)) lab = String(prev).replace(/\s+$/, "").replace(/\n+$/, "");
    else if (injected && labelOf(injected)) lab = String(injected).replace(/\s+$/, "");
    if (lab) {
      const font = cell.font || {};
      const base = font.size || 11;
      const rowH = (cell.worksheet && cell.worksheet.getRow(cell.row).height) || (base * 2);
      const valSize = Math.max(base, Math.min(base * 2.6, Math.max(base, rowH - base * 1.25 - 2)));
      const color = font.color;
      const face = { name: font.name, family: font.family, scheme: font.scheme };
      const labFont = Object.assign({}, face, { size: base, bold: !!font.bold, italic: !!font.italic });
      const valFont = Object.assign({}, face, { size: valSize, bold: true });
      if (color) { labFont.color = color; valFont.color = color; }
      cell.value = { richText: [
        { font: labFont, text: lab.replace(/\n/g, "") + "\n" },
        { font: valFont, text: String(ev) }
      ] };
      return;
    }
    cell.value = ev;
  }


  // View-size bump for downloaded workbooks. Print still uses fit-to-page so the sheet stays on one page.
  const FONT_SCALE = 1.5;

  function bumpSize(sz, factor) {
    const n = (sz == null || sz === 0) ? 11 : Number(sz);
    if (!Number.isFinite(n) || n <= 0) return Math.round(11 * factor * 10) / 10;
    return Math.round(n * factor * 10) / 10;
  }
  function copyFont(font) {
    if (!font) return null;
    const size = typeof font.size === "number" ? font.size : 11;
    const out = { size: size };
    if (font.name) out.name = String(font.name);
    if (typeof font.family === "number") out.family = font.family;
    if (font.scheme) out.scheme = String(font.scheme);
    if (typeof font.charset === "number") out.charset = font.charset;
    if (font.bold) out.bold = true;
    if (font.italic) out.italic = true;
    if (font.underline) out.underline = font.underline;
    if (font.vertAlign) out.vertAlign = font.vertAlign;
    if (font.strike) out.strike = true;
    if (font.color && typeof font.color === "object") {
      const c = {};
      if (font.color.argb) c.argb = String(font.color.argb);
      if (font.color.theme != null) c.theme = font.color.theme;
      if (font.color.tint != null) c.tint = font.color.tint;
      if (Object.keys(c).length) out.color = c;
    }
    return out;
  }
  function scaleFont(font, factor) {
    const src = copyFont(font) || { size: 11 };
    src.size = bumpSize(src.size, factor);
    return src;
  }
  function collectFontSnaps(ws) {
    let lastRow = Math.max(ws.rowCount || 0, ws.actualRowCount || 0, 1);
    let lastCol = Math.max(ws.columnCount || 0, 1);
    for (let c = 1; c <= 60; c++) if (ws.getColumn(c).width) lastCol = Math.max(lastCol, c);
    for (let r = 1; r <= 80; r++) if (ws.getRow(r).height) lastRow = Math.max(lastRow, r);
    const snaps = [];
    const seen = new Set();
    for (let r = 1; r <= lastRow; r++) {
      const row = ws.getRow(r);
      for (let c = 1; c <= lastCol; c++) {
        const cell = row.getCell(c);
        const tcell = (cell && cell.master && cell.master.address) ? cell.master : cell;
        const key = ws.name + "!" + (tcell && tcell.address);
        if (!tcell || seen.has(key)) continue;
        seen.add(key);
        const v = tcell.value;
        let rich = null;
        if (v && typeof v === "object" && Array.isArray(v.richText)) {
          rich = v.richText.map((run) => ({ text: run.text, font: copyFont(run.font || tcell.font) }));
        }
        snaps.push({ cell: tcell, font: copyFont(tcell.font), rich: rich });
      }
    }
    return { snaps, lastRow, lastCol };
  }
  function scaleRowCols(ws, factor, lastRow, lastCol) {
    for (let r = 1; r <= lastRow; r++) {
      const row = ws.getRow(r);
      if (row.height != null && row.height !== 0) row.height = bumpSize(row.height, factor);
    }
    for (let c = 1; c <= lastCol; c++) {
      const col = ws.getColumn(c);
      if (col.width != null && col.width !== 0) col.width = Math.round(col.width * factor * 100) / 100;
    }
    const props = ws.properties;
    if (props && props.defaultRowHeight) props.defaultRowHeight = bumpSize(props.defaultRowHeight, factor);
    if (!ws.pageSetup) ws.pageSetup = {};
    ws.pageSetup.fitToPage = true;
    ws.pageSetup.fitToWidth = 1;
    ws.pageSetup.fitToHeight = 1;
    ws.pageSetup.scale = 100;
  }
  function applyFontSnaps(snaps, factor) {
    for (const s of snaps) {
      if (s.rich) {
        s.cell.value = { richText: s.rich.map((run) => ({ text: run.text, font: scaleFont(run.font, factor) })) };
      }
      if (s.font) s.cell.font = scaleFont(s.font, factor);
    }
  }
  function enlargeWorkbook(wb, factor) {
    if (!wb || !factor || factor === 1) return;
    const all = [];
    const sheets = [];
    for (const ws of wb.worksheets) {
      const { snaps, lastRow, lastCol } = collectFontSnaps(ws);
      all.push.apply(all, snaps);
      sheets.push({ ws, lastRow, lastCol });
    }
    for (const s of sheets) scaleRowCols(s.ws, factor, s.lastRow, s.lastCol);
    applyFontSnaps(all, factor);
  }

  async function exportRecord(record, formItems) {
    const wb = await loadTemplate(record.building);
    const form = (formItems.forms || []).find((f) => f.id === record.formId);
    if (!form) throw new Error("양식을 찾을 수 없습니다.");
    const sheetList = (typeof PrintEngine.sheetsForRecord === "function") ? PrintEngine.sheetsForRecord(form, record) : form.sheets.slice();
    const keep = new Set(sheetList);
    const extraSheets = new Set(sheetList.filter((s) => form.sheets.indexOf(s) < 0));
    // Only this inspection's sheets stay in the file, in their original order.
    for (const ws of wb.worksheets.slice()) {
      if (!keep.has(ws.name)) wb.removeWorksheet(ws.id);
    }
    if (wb.definedNames && wb.definedNames.model) {
      try {
        wb.definedNames.model = (wb.definedNames.model || []).filter((dn) =>
          (dn.ranges || []).every((r) => [...keep].some((n) => r.indexOf(n) >= 0 || r.indexOf("'" + n.replace(/'/g, "''") + "'") >= 0)));
      } catch (e) { /* ignore */ }
    }

    for (const ws of wb.worksheets) {
      ws.eachRow({ includeEmpty: false }, (row) => {
        row.eachCell({ includeEmpty: false }, (cell) => {
          const v = cell.value;
          const f = (v && typeof v === "object" && v.formula) ? v.formula : "";
          if (f && /TODAY/i.test(String(f))) cell.value = record.date;
          if (typeof v === "string" && /초물|중물|종물/.test(v)) cell.value = injectTimeText(v, record.times);
        });
      });
    }

    for (const sheetName of sheetList) {
      const ws = wb.getWorksheet(sheetName);
      if (!ws) continue;
      if (extraSheets.has(sheetName) && typeof FormUtil !== "undefined") {
        const extras = FormUtil.formItemsFor(form, record).filter((it) => it.sheet === sheetName);
        let headerTo = (typeof FormUtil.sheetFirstItemRow === "function") ? FormUtil.sheetFirstItemRow(formItems, sheetName) : Infinity;
        if (headerTo == null) headerTo = Infinity;
        const keepR = new Set();
        for (const it of extras) {
          const a = it.startRow, b = it.endRow || a;
          if (a == null) continue;
          if (!Number.isFinite(headerTo)) headerTo = a;
          for (let r = a; r <= b; r++) keepR.add(r);
        }
        if (Number.isFinite(headerTo)) {
          const last = ws.rowCount || headerTo;
          for (let r = 1; r <= last; r++) {
            if (r < headerTo || keepR.has(r)) continue;
            ws.getRow(r).hidden = true;
          }
        }
      }
      const fill = PrintEngine.buildFill(record, formItems, sheetName);
      // spec in force for this inspection
      for (const o of fill.overrides) {
        for (let r = o.r1; r <= o.r2; r++) {
          ws.getRow(r).eachCell({ includeEmpty: false }, (cell) => {
            if (typeof cell.value === "string" && cell.value.trim() === o.from) cell.value = o.to;
          });
        }
      }
      for (const key of fill.dateCells) setCell(ws, key.split("!").pop(), record.date);
      const j = record.judgments && record.judgments[sheetName];
      for (const key of fill.judgmentCells) if (j) setCell(ws, key.split("!").pop(), j);
      for (const [key, role] of Object.entries(fill.signCells)) {
        const val = fill.signs[role];
        if (!val) continue;
        const cell = ws.getCell(key.split("!").pop());
        if (cell.value == null || cell.value === "") cell.value = val;
      }
      const vals = (record.values && record.values[sheetName]) || {};
      for (const [addr, rec] of Object.entries(vals)) {
        const ev = (rec && typeof rec === "object") ? rec.value : rec;
        if (ev == null || ev === "") continue;
        const key = sheetName + "!" + addr;
        fillValue(ws.getCell(addr), ev, fill.preprints && fill.preprints[key]);
      }
      const remarks = (record.remarks && record.remarks[sheetName]) || {};
      for (const [addr, text] of Object.entries(remarks)) {
        if (!text) continue;
        const cell = ws.getCell(addr);
        if (cell.value == null || cell.value === "") cell.value = text;
        else cell.value = String(cell.value) + "\n" + text;
      }
    }

    enlargeWorkbook(wb, FONT_SCALE);
    const buf = await wb.xlsx.writeBuffer();
    const blob = new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    const safe = String(form.name).replace(/[\\/:*?"<>|,']/g, "_").replace(/\s+/g, "_");
    const name = `${record.building === "A" ? "A동" : "B동"}_${safe}_${record.date}.xlsx`;
    return { blob, name };
  }

  function downloadBlob(blob, name) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  }

  global.ExportEngine = { exportRecord, downloadBlob, loadTemplate, enlargeWorkbook, FONT_SCALE };
})(window);

/* 순회검사 앱 v1.2.9 */
(function () {
  "use strict";
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const VERSION = "1.2.9";
  const ROUNDS = [["first", "초물"], ["mid", "중물"], ["last", "종물"]];
  const RLABEL = { first: "초물", mid: "중물", last: "종물" };
  const ROLES = ["관리자", "품질팀", "현장 검사자", "조회"];
  const MAX_PHOTOS = 4;
  const MAX_NG_PHOTOS = 3;

  const state = {
    forms: null, layouts: null,
    building: lsGet("patrol.building") || "A",
    boardDate: today(),
    profile: loadProfile(),
    standards: null,
    route: { name: "board", arg: "" },
    rec: null, part: null, round: "first", filter: "all", q: "",
    hist: { from: "", to: "", formId: "", status: "", q: "" },
    issueFilter: "open", openIssue: "",
    stdFormId: "",
    sync: { status: "off", pending: 0 },
    glove: lsGet("patrol.glove") === "1"
  };

  /* ---------- small utils ---------- */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  function today() {
    const d = new Date(), z = (n) => String(n).padStart(2, "0");
    return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
  }
  function nowHM() { const d = new Date(), z = (n) => String(n).padStart(2, "0"); return z(d.getHours()) + ":" + z(d.getMinutes()); }
  function fmtTime(iso) {
    if (!iso) return "";
    const d = new Date(iso); if (isNaN(d)) return iso;
    const z = (n) => String(n).padStart(2, "0");
    return `${d.getMonth() + 1}/${d.getDate()} ${z(d.getHours())}:${z(d.getMinutes())}`;
  }
  function esc(s) { return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._id); toast._id = setTimeout(() => t.classList.remove("show"), 2000);
  }
  function bName(b) { return b === "B" ? "B동" : "A동"; }
  function loadProfile() {
    try { const p = JSON.parse(lsGet("patrol.profile") || "{}"); return { name: p.name || "", role: ROLES.includes(p.role) ? p.role : "관리자" }; }
    catch (e) { return { name: "", role: "관리자" }; }
  }
  function saveProfile() { lsSet("patrol.profile", JSON.stringify(state.profile)); }

  /* ---------- glove mode (bigger inputs/buttons, per device, default OFF) ---------- */
  function applyGlove() { document.body.classList.toggle("glove", !!state.glove); }
  function setGlove(on) {
    state.glove = !!on;
    lsSet("patrol.glove", state.glove ? "1" : "0");
    applyGlove();
    for (const b of $$('[data-act="glove"]')) {
      b.classList.toggle("on", state.glove);
      b.setAttribute("aria-pressed", state.glove ? "true" : "false");
      if (b.classList.contains("glove-toggle")) b.textContent = state.glove ? "장갑 ON" : "장갑 OFF";
      if (b.classList.contains("glove-set")) b.textContent = "장갑 모드: " + (state.glove ? "켜짐" : "꺼짐");
    }
  }

  /* ---------- permissions ---------- */
  const isManager = () => state.profile.role === "관리자" || state.profile.role === "품질팀";
  const canSpec = () => state.profile.role === "관리자";
  function canEdit(rec) {
    if (!rec) return false;
    const r = state.profile.role;
    if (r === "조회") return false;
    if (rec.status === "final") return false;
    if (r === "현장 검사자") return !rec.inspector || rec.inspector === state.profile.name;
    return true;
  }
  function canReopen(rec) {
    if (state.profile.role === "조회") return false;
    return isManager() || rec.inspector === state.profile.name;
  }

  /* ---------- forms / specs ---------- */
  const formsFor = (b) => state.forms.forms.filter((f) => f.building === b);
  const formById = (id) => state.forms.forms.find((f) => f.id === id);
  const itemsFor = (form, rec) => FormUtil.formItemsFor(form, rec);
  const partsFor = (form, rec) => FormUtil.formParts(form, rec);
  const itemIndex = {};
  function indexItems() { for (const f of state.forms.forms) for (const it of f.items) itemIndex[it.id] = it; }
  const formMarkets = (form) => FormUtil.formMarkets(form);
  const sfVisible = (rec, sf) => FormUtil.sfVisible(rec, sf);
  function overrideText(itemId) {
    const o = state.standards && state.standards.overrides && state.standards.overrides[itemId];
    return o ? o.specText : null;
  }
  function effSpecText(rec, it) {
    if (rec && rec.specs && rec.specs[it.id] != null) return rec.specs[it.id];
    return it.specText || "";
  }
  function specsFor(rec, it, sf, field) {
    if (typeof FormUtil !== "undefined" && FormUtil.specsForField) return FormUtil.specsForField(it, sf, field, rec);
    if (rec && rec.specs && rec.specs[it.id] != null) return SpecUtil.parseSpecText(rec.specs[it.id]);
    const list = it.specs || [];
    if (sf && sf.variant && sf.variant !== "내수" && sf.variant !== "유럽") {
      const v = list.filter((s) => s.variant === sf.variant);
      if (v.length) return v;
    }
    return list;
  }

  /* ---------- record helpers ---------- */
  function getVal(rec, sheet, addr) { return rec.values && rec.values[sheet] && rec.values[sheet][addr]; }
  function visibleFields(rec, it, rd) {
    const out = [];
    for (const sf of it.subfields) {
      if (!sfVisible(rec, sf)) continue;
      for (const f of (sf.rounds && sf.rounds[rd]) || []) out.push({ sf, f });
    }
    return out;
  }
  const ikey = (it, rd) => it.id + "|" + rd;
  /* item-round judgment: manual > field judgments */
  function itemJudge(rec, it, rd) {
    const fields = visibleFields(rec, it, rd);
    if (!fields.length) return { j: "", filled: 0, total: 0, manual: false };
    let filled = 0, ng = false, unknown = false;
    for (const { f } of fields) {
      const v = getVal(rec, it.sheet, f.addr);
      if (v && v.value !== "" && v.value != null) {
        filled++;
        if (v.judgment === "NG") ng = true;
        else if (v.judgment !== "OK") unknown = true;
      }
    }
    const m = rec.manual && rec.manual[ikey(it, rd)];
    if (m) return { j: m, filled, total: fields.length, manual: true };
    let j = "";
    if (ng) j = "NG";
    else if (filled && filled === fields.length) j = unknown ? "?" : "OK";
    return { j, filled, total: fields.length, manual: false };
  }
  function roundStats(rec, form, rd) {
    let total = 0, done = 0, ng = 0;
    for (const it of itemsFor(form, rec)) {
      const r = itemJudge(rec, it, rd);
      if (!r.total) continue;
      total++;
      if (r.manual || r.filled === r.total) done++;
      if (r.j === "NG") ng++;
    }
    return { total, done, ng };
  }
  function partStats(rec, part, rd) {
    let total = 0, done = 0, ng = 0;
    for (const it of part.items) {
      const r = itemJudge(rec, it, rd);
      if (!r.total) continue;
      total++;
      if (r.manual || r.filled === r.total) done++;
      if (r.j === "NG") ng++;
    }
    return { total, done, ng };
  }
  function recStats(rec) {
    const form = formById(rec.formId);
    if (!form) return { total: 0, done: 0, ng: 0, pct: 0 };
    let total = 0, done = 0, ng = 0;
    for (const [rd] of ROUNDS) { const s = roundStats(rec, form, rd); total += s.total; done += s.done; ng += s.ng; }
    return { total, done, ng, pct: total ? Math.round(done / total * 100) : 0 };
  }
  function autoJudgment(rec) {
    const s = recStats(rec);
    if (s.ng) return "NG";
    if (s.total && s.done === s.total) return "OK";
    return "";
  }
  function effJudgment(rec) { return rec.judgmentManual ? rec.judgment : autoJudgment(rec); }
  function applySheetJudgments(rec) {
    const form = formById(rec.formId); if (!form) return;
    const j = effJudgment(rec);
    rec.judgment = j;
    rec.judgments = {};
    const sheetNames = PrintEngine.sheetsForRecord ? PrintEngine.sheetsForRecord(form, rec) : form.sheets;
    for (const s of sheetNames) rec.judgments[s] = j;
  }
  function logChange(rec, key, before, after) {
    if ((before ?? "") === (after ?? "")) return;
    rec.changes = rec.changes || [];
    rec.changes.push({ at: new Date().toISOString(), by: state.profile.name || "", key, before: before ?? "", after: after ?? "" });
    if (rec.changes.length > 300) rec.changes = rec.changes.slice(-300);
  }

  /* NG list for issues */
  function ngList(rec) {
    const form = formById(rec.formId); if (!form) return [];
    const out = [];
    for (const it of itemsFor(form, rec)) {
      for (const [rd] of ROUNDS) {
        const r = itemJudge(rec, it, rd);
        if (r.j !== "NG") continue;
        const vals = visibleFields(rec, it, rd).map(({ f }) => getVal(rec, it.sheet, f.addr)).filter((v) => v && v.value !== "").map((v) => v.value);
        out.push({ key: ikey(it, rd), it, rd, values: vals, issue: (rec.issues && rec.issues[ikey(it, rd)]) || {} });
      }
    }
    return out;
  }

  /* Field-level merge: if another device's version arrived while this one was open,
     re-apply only the fields changed here on top of it (instead of overwriting everything). */
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const isObj = (o) => o && typeof o === "object" && !Array.isArray(o);
  function diffPaths(a, b, path, out) {
    if (isObj(a) && isObj(b)) {
      for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diffPaths(a[k], b[k], path.concat(k), out);
    } else if (JSON.stringify(a) !== JSON.stringify(b)) out.push(path);
    return out;
  }
  function getPath(o, path) { return path.reduce((x, k) => (x == null ? undefined : x[k]), o); }
  function setPath(o, path, v) {
    let x = o;
    for (let i = 0; i < path.length - 1; i++) { if (!isObj(x[path[i]])) x[path[i]] = {}; x = x[path[i]]; }
    const last = path[path.length - 1];
    if (v === undefined) delete x[last]; else x[last] = clone(v);
  }
  const SKIP = new Set(["updatedAt", "syncedAt", "changes", "judgments"]);
  function snap(rec) { state.recSnap = rec ? { id: rec.id, updatedAt: rec.updatedAt, obj: clone(rec) } : null; }
  async function mergeWithStored(rec) {
    const sn = state.recSnap;
    if (!sn || sn.id !== rec.id) return rec;
    const db = await PatrolDB.getRecord(rec.id);
    if (!db || !(db.updatedAt > sn.updatedAt)) return rec;
    const paths = diffPaths(sn.obj, rec, [], []).filter((p) => p.length && !SKIP.has(p[0]));
    const merged = clone(db);
    for (const p of paths) setPath(merged, p, getPath(rec, p));
    const seen = new Set((merged.changes || []).map((c) => c.at + c.key));
    for (const c of rec.changes || []) if (!seen.has(c.at + c.key)) (merged.changes = merged.changes || []).push(c);
    merged.changes = (merged.changes || []).sort((x, y) => (x.at < y.at ? -1 : 1)).slice(-300);
    return merged;
  }

  let saveTimer = null;
  async function persist(rec, opts) {
    rec = rec || state.rec;
    if (!rec) return;
    const isCur = state.rec && rec.id === state.rec.id;
    if (isCur && state.recSnap && state.recSnap.id === rec.id && !(opts && opts.force)) {
      const changed = diffPaths(state.recSnap.obj, rec, [], []).filter((p) => p.length && p[0] !== "updatedAt" && p[0] !== "syncedAt");
      if (!changed.length) return;
    }
    if (rec.kind === "inspection" && isCur) {
      rec = await mergeWithStored(rec);
      state.rec = rec;
    }
    if (rec.kind === "inspection") applySheetJudgments(rec);
    await PatrolDB.saveRecord(rec);
    if (isCur) snap(rec);
    Sync.schedule();
    if (!(opts && opts.quiet)) flashSaved();
  }
  function persistSoon() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => persist(state.rec), 400);
  }
  function flashSaved() {
    const el = $("#saved-ind"); if (!el) return;
    el.textContent = "저장됨 " + nowHM();
  }

  /* ---------- standards (synced record) ---------- */
  async function loadStandards() {
    let s = await PatrolDB.getRecord("__standards__");
    if (!s) s = { id: "__standards__", kind: "standards", overrides: {}, log: [], updatedAt: "", syncedAt: "" };
    state.standards = s;
  }
  async function setOverride(itemId, text, reason) {
    const s = state.standards, it = itemIndex[itemId];
    const before = overrideText(itemId) ?? it.specText;
    const after = text.trim();
    if (after === before) return false;
    if (!after || after === it.specText) delete s.overrides[itemId];
    else s.overrides[itemId] = { specText: after, at: new Date().toISOString(), by: state.profile.name || "" };
    s.log = s.log || [];
    s.log.push({ at: new Date().toISOString(), by: state.profile.name || "", itemId, before, after: after || it.specText, reason: reason || "" });
    if (s.log.length > 1000) s.log = s.log.slice(-1000);
    await PatrolDB.saveRecord(s);
    Sync.schedule();
    return true;
  }

  /* ---------- migration from v1.1 (one record per building/day) ---------- */
  async function migrateV11() {
    if (await PatrolDB.getMeta("migrated.v12", false)) return;
    const all = await PatrolDB.allRecords();
    const legacy = all.filter((r) => !r.kind && /^[AB]:\d{4}-\d{2}-\d{2}$/.test(r.id));
    const kept = [];
    for (const old of legacy) {
      for (const form of formsFor(old.building)) {
        const has = form.sheets.some((s) => Object.keys((old.values || {})[s] || {}).length || Object.keys((old.remarks || {})[s] || {}).length);
        if (!has) continue;
        const rec = PatrolDB.newRecord({
          building: old.building, formId: form.id, date: old.date,
          inspector: (old.signs && old.signs.write) || "", times: old.times || {}, signs: old.signs || {},
          market: formMarkets(form).length ? "domestic" : ""
        });
        for (const s of form.sheets) {
          if (old.values && old.values[s]) rec.values[s] = old.values[s];
          if (old.remarks && old.remarks[s]) rec.remarks[s] = old.remarks[s];
          if (old.judgments && old.judgments[s]) { rec.judgment = old.judgments[s]; rec.judgmentManual = true; }
        }
        for (const it of form.items) for (const pid of (old.photos && old.photos[it.id]) || []) if (rec.photos.length < MAX_PHOTOS) rec.photos.push(pid);
        applySheetJudgments(rec);
        await PatrolDB.putRecordRaw(rec);
      }
      kept.push(old);
      await PatrolDB.deleteRecordHard(old.id);
    }
    if (kept.length) await PatrolDB.setMeta("legacy.v11", kept);
    await PatrolDB.setMeta("migrated.v12", true);
  }

  /* ---------- routing ---------- */
  function parseHash() {
    const h = (location.hash || "#/").replace(/^#\/?/, "");
    const path = h.split("?")[0];
    const [name, ...rest] = path.split("/");
    return { name: name || "board", arg: decodeURIComponent(rest.join("/")) };
  }
  async function consumeSyncImport() {
    const m = (location.hash || "").match(/^#\/sync\?c=([^&]+)/);
    if (!m) return false;
    try {
      const o = Sync.importPayload(decodeURIComponent(m[1]));
      await Sync.test(o.url, o.password);
      Sync.setConfig(o.url, o.password);
      toast("동기화 설정을 넣었습니다");
      await Sync.syncNow();
    } catch (err) {
      toast("동기화 설정을 넣지 못했습니다: " + syncErr((err && err.code) || (err && err.message) || ""));
    }
    if ((location.hash || "").indexOf("#/sync") === 0) location.hash = "#/settings";
    return true;
  }
  function paintSyncQr() {
    const el = document.getElementById("sync-qr");
    if (!el) return;
    const href = Sync.exportPayload();
    if (!href) { el.textContent = ""; return; }
    if (typeof qrcode !== "function") { el.innerHTML = "<p class=\"muted\">주소를 복사해 휴대전화에서 여세요.</p><code class=\"sync-href\">" + esc(href) + "</code>"; return; }
    try {
      const q = qrcode(0, "M");
      q.addData(href);
      q.make();
      el.innerHTML = q.createSvgTag(4, 2);
    } catch (err) {
      el.innerHTML = "<p class=\"muted\">주소를 복사해 휴대전화에서 여세요.</p><code class=\"sync-href\">" + esc(href) + "</code>";
    }
  }
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }

  const NAV = [
    ["board", "현황판", "▦"], ["history", "검사관리", "☰"], ["register", "검사등록", "＋"],
    ["issues", "부적합", "!"], ["standards", "기준정보", "≡"], ["settings", "설정·데이터", "⚙"]
  ];
  const MNAV = [["board", "현황"], ["history", "검사"], ["register", "등록"], ["issues", "부적합"], ["settings", "더보기"]];

  function syncLabel() {
    const s = state.sync;
    if (s.status === "off") return { t: "동기화 꺼짐", c: "off" };
    if (s.status === "syncing") return { t: "동기화 중…", c: "run" };
    if (s.status === "offline") return { t: "오프라인" + (s.pending ? " · 대기 " + s.pending : ""), c: "warn" };
    if (s.status === "auth") return { t: "비밀번호 오류", c: "err" };
    if (s.status === "error") return { t: "동기화 오류" + (s.pending ? " · 대기 " + s.pending : ""), c: "err" };
    if (s.pending) return { t: "대기 " + s.pending, c: "warn" };
    return { t: "동기화 " + (s.lastAt ? fmtTime(s.lastAt).split(" ")[1] : ""), c: "ok" };
  }

  function shell(content, opts) {
    const r = state.route.name;
    const active = r === "inspect" || r === "print" ? "history" : r;
    const sl = syncLabel();
    const p = state.profile;
    return `<div class="layout">
      <aside class="side no-print">
        <div class="brand"><span class="logo">${state.building}</span><div><div class="brand-sub">${bName(state.building)}</div><div class="brand-name">순회검사</div></div></div>
        <nav>${NAV.map(([k, label, ic]) => `<a href="#/${k}" class="${active === k ? "on" : ""}"><span class="ic">${ic}</span>${label}</a>`).join("")}</nav>
        <div class="side-foot"><strong>${esc(p.name || "이름 없음")}</strong><span>${esc(p.role)}</span></div>
      </aside>
      <div class="main">
        <header class="topbar no-print">
          <div class="bld-toggle">${["A", "B"].map((b) => `<button data-act="bld" data-b="${b}" class="${state.building === b ? "on" : ""}">${bName(b)}</button>`).join("")}</div>
          <div class="top-mid">${esc(opts && opts.title || "")}</div>
          <button type="button" class="glove-toggle no-print ${state.glove ? "on" : ""}" data-act="glove" aria-pressed="${state.glove ? "true" : "false"}" title="입력칸과 버튼을 크게 (장갑 끼고 쓰기)">${state.glove ? "장갑 ON" : "장갑 OFF"}</button>
          ${state.sync.status === "off" ? `<a class="sync-pill off" href="#/settings" title="설정에서 연결">동기화 안 함</a>` : `<button class="sync-pill ${sl.c}" data-act="sync-now" title="눌러서 지금 동기화">${esc(sl.t)}</button>`}
        </header>
        <main class="content">${content}</main>
      </div>
      <nav class="bottom-nav no-print">${MNAV.map(([k, label]) => `<a href="#/${k}" class="${active === k || (k === "settings" && (active === "standards")) ? "on" : ""}">${label}</a>`).join("")}</nav>
    </div>`;
  }

  async function render() {
    if (await consumeSyncImport()) return;
    state.route = parseHash();
    const r = state.route;
    let html = "";
    try {
      if (r.name === "board") html = await viewBoard();
      else if (r.name === "register") html = viewRegister();
      else if (r.name === "inspect") html = await viewInspect(r.arg);
      else if (r.name === "history") html = await viewHistory();
      else if (r.name === "issues") html = await viewIssues();
      else if (r.name === "standards") html = viewStandards();
      else if (r.name === "settings") html = await viewSettings();
      else if (r.name === "print") html = await viewPrint(r.arg);
      else html = await viewBoard();
    } catch (err) {
      console.error(err);
      html = `<div class="card"><h2>화면을 그리지 못했습니다</h2><pre>${esc(String(err && err.stack || err))}</pre></div>`;
    }
    const titles = { board: "현황판", register: "검사 등록", inspect: "검사 입력", history: "검사 관리", issues: "부적합 관리", standards: "기준정보", settings: "설정 · 데이터", print: "인쇄 미리보기" };
    $("#app").innerHTML = r.name === "print" ? html : shell(html, { title: titles[r.name] || "" });
    document.documentElement.dataset.view = r.name;
    loadPhotos();
    if (r.name === "settings") paintSyncQr();
    if (r.name === "inspect") { restoreScroll(); applyPendingFocus(); }
  }
  function restoreScroll() { if (state._scroll != null) { window.scrollTo(0, state._scroll); state._scroll = null; } }
  async function rerenderKeep() { state._scroll = window.scrollY; await render(); }

  /* ---------- 현황판 ---------- */
  async function viewBoard() {
    const date = state.boardDate;
    const recs = (await PatrolDB.listRecords()).filter((r) => r.building === state.building);
    const day = recs.filter((r) => r.date === date);
    const done = day.filter((r) => r.status === "final").length;
    const ngRecs = day.filter((r) => effJudgment(r) === "NG").length;
    const openIssues = [];
    for (const r of recs) for (const n of ngList(r)) if (!n.issue.closed) openIssues.push({ r, n });
    const forms = formsFor(state.building);
    const tiles = forms.map((f) => {
      const rs = day.filter((r) => r.formId === f.id);
      let st = `<span class="muted">미실시</span>`, cls = "";
      if (rs.length) {
        const r = rs[0], s = recStats(r), j = effJudgment(r);
        if (r.status === "final") { st = `<span class="badge ${j === "NG" ? "ng" : "ok"}">${j === "NG" ? "부적합" : "완료"}</span>`; cls = j === "NG" ? "t-ng" : "t-ok"; }
        else { st = `<span class="badge warn">진행 ${s.pct}%</span>${s.ng ? ` <span class="badge ng">NG ${s.ng}</span>` : ""}`; cls = "t-run"; }
      }
      const target = rs.length ? `#/inspect/${rs[0].id}` : `#/register/${encodeURIComponent(f.id)}`;
      return `<a class="tile ${cls}" href="${target}"><span class="t-name">${esc(f.name)}</span>${st}</a>`;
    }).join("");
    const perForm = forms.map((f) => ({ f, n: recs.filter((r) => r.formId === f.id && r.date === date).length })).filter((x) => x.n);
    const pending = day.filter((r) => r.status !== "final");
    return `<div class="page-head">
        <div><div class="eyebrow">LINE BOARD · ${esc(date)}</div><h1>${date === today() ? "금일" : esc(date)} 검사 현황</h1></div>
        <div class="head-actions"><input type="date" id="board-date" value="${esc(date)}"><a class="btn" href="#/register">검사 시작</a></div>
      </div>
      <div class="kpis">
        <div class="kpi"><span>등록</span><b>${day.length}</b><small>건</small></div>
        <div class="kpi"><span>완료율</span><b>${day.length ? Math.round(done / day.length * 100) : 0}%</b><small>${done}건 마감</small></div>
        <div class="kpi"><span>미완료</span><b>${day.length - done}</b><small>진행 중</small></div>
        <div class="kpi ${ngRecs ? "kpi-ng" : ""}"><span>부적합</span><b>${ngRecs}</b><small>판정 NG · 미조치 ${openIssues.length}</small></div>
      </div>
      <section class="panel"><div class="panel-h"><h2>차종 일정</h2><span class="muted">기록 없는 차종은 미실시</span></div>
        <div class="tiles">${tiles}</div></section>
      <div class="two-col">
        <section class="panel"><div class="panel-h"><h2>미완료 업무</h2><a href="#/history">목록</a></div>
          ${pending.length ? pending.map((r) => { const s = recStats(r); return `<a class="row-link" href="#/inspect/${r.id}"><span>${esc(formById(r.formId)?.name || r.formId)}</span><span class="muted">${esc(r.inspector || "-")} · ${s.done}/${s.total}</span></a>`; }).join("") : `<p class="empty">남은 검사가 없습니다.</p>`}
        </section>
        <section class="panel"><div class="panel-h"><h2>미조치 부적합</h2><a href="#/issues">목록</a></div>
          ${openIssues.length ? openIssues.slice(0, 8).map(({ r, n }) => `<a class="row-link" href="#/issues" data-act="open-issue" data-k="${esc(r.id + "::" + n.key)}"><span>${esc(formById(r.formId)?.name || "")} · ${esc(n.it.name)}</span><span class="badge ng">${RLABEL[n.rd]} ${esc(n.values.join(", "))}</span></a>`).join("") : `<p class="empty">미조치 부적합이 없습니다.</p>`}
        </section>
      </div>
      ${perForm.length ? "" : ""}`;
  }

  /* ---------- 검사 등록 ---------- */
  function viewRegister() {
    const pre = state.route.arg || "";
    const forms = formsFor(state.building);
    if (state.profile.role === "조회") return `<div class="card">조회 권한은 검사를 등록할 수 없습니다. 설정에서 역할을 바꾸세요.</div>`;
    const sel = forms.find((f) => f.id === pre) || forms[0];
    const markets = sel ? formMarkets(sel) : [];
    return `<div class="page-head"><div><div class="eyebrow">검사등록</div><h1>새 검사</h1></div></div>
      <div class="card form-card">
        <div class="row2">
          <label class="field"><span>검사 일자</span><input type="date" id="r-date" value="${today()}"></label>
          <label class="field"><span>검사자</span><input type="text" id="r-inspector" value="${esc(state.profile.name)}" placeholder="이름"></label>
        </div>
        <label class="field"><span>차종 (${bName(state.building)})</span>
          <select id="r-form">${forms.map((f) => `<option value="${esc(f.id)}" ${sel && f.id === sel.id ? "selected" : ""}>${esc(f.name)} — ${esc((f.partName || "").replace(/\n/g, " / "))}</option>`).join("")}</select>
        </label>
        <div id="r-market-wrap">${marketPicker(markets, "domestic")}</div>
        <label class="field"><span>특이사항</span><textarea id="r-remark" rows="2" placeholder="없으면 비워 두세요"></textarea></label>
        <div id="r-dup"></div>
        <button class="btn wide" data-act="register">등록하고 입력 시작</button>
      </div>`;
  }
  function marketPicker(markets, cur) {
    if (!markets.length) return "";
    return `<div class="field"><span class="lab">사양 (내수/유럽)</span><div class="seg">
      <button type="button" data-act="r-market" data-m="domestic" class="${cur === "domestic" ? "on" : ""}">내수</button>
      <button type="button" data-act="r-market" data-m="europe" class="${cur === "europe" ? "on" : ""}">유럽</button></div></div>`;
  }

  async function doRegister() {
    const date = $("#r-date").value || today();
    const formId = $("#r-form").value;
    const form = formById(formId);
    const inspector = $("#r-inspector").value.trim();
    if (!inspector) { toast("검사자 이름을 넣어 주세요"); $("#r-inspector").focus(); return; }
    if (!state.profile.name) { state.profile.name = inspector; saveProfile(); }
    const mBtn = $('[data-act="r-market"].on');
    const specs = {};
    for (const it of itemsFor(form, null)) { const o = overrideText(it.id); if (o != null) specs[it.id] = o; }
    const rec = PatrolDB.newRecord({
      building: form.building, formId, date, inspector, remark: $("#r-remark").value.trim(),
      market: formMarkets(form).length ? (mBtn ? mBtn.dataset.m : "domestic") : "",
      signs: { write: inspector, review: "", approve: "" }, specs
    });
    rec.times.first = date === today() ? nowHM() : "";
    await persist(rec, { quiet: true });
    state.round = "first"; state.filter = "all"; state.q = ""; state.part = null;
    go("#/inspect/" + rec.id);
  }

  /* ---------- 검사 입력 ---------- */
  async function viewInspect(id) {
    if (!state.rec || state.rec.id !== id) { state.rec = await PatrolDB.getRecord(id); snap(state.rec); state.part = null; }
    const rec = state.rec;
    if (!rec || rec.deleted) return `<div class="card">검사를 찾을 수 없습니다. <a href="#/history">검사 관리</a></div>`;
    await loadNgPhotos(rec.id);
    const form = formById(rec.formId);
    if (!form) return `<div class="card">이 검사의 양식(${esc(rec.formId)})이 현재 앱에 없습니다.</div>`;
    const edit = canEdit(rec);
    const rd = state.round;
    const markets = formMarkets(form);
    const j = effJudgment(rec);
    const tabs = ROUNDS.map(([k, l]) => { const s = roundStats(rec, form, k); return `<button data-act="round" data-r="${k}" class="${rd === k ? "on" : ""}">${l} <small>${s.done}/${s.total}</small>${s.ng ? `<i class="dot-ng"></i>` : ""}</button>`; }).join("");
    const parts = partsFor(form, rec);
    const searching = !!(state.q && state.q.trim());
    const multi = parts.length > 1;
    if (multi && state.part && !parts.some((p) => p.key === state.part) && !searching) state.part = null;
    const showList = multi && !state.part && !searching;
    let items = "", lastProc = null, shown = 0;
    if (showList) {
      items = `<div class="part-grid">` + parts.map((p, i) => {
        const s = partStats(rec, p, rd);
        return `<button type="button" class="part-card${state._partSel === i + 1 ? " sel" : ""}" data-act="part" data-part="${esc(p.key)}" data-n="${i + 1}">
          <span class="p-num">${i + 1}</span>
          <span class="p-name">${esc(p.name)}</span>
          <span class="p-prog">${s.done}/${s.total}</span>
          <span class="p-meta">${p.items.length}개 항목${s.ng ? ` <span class="badge ng">NG ${s.ng}</span>` : ""}</span>
        </button>`;
      }).join("") + `</div>`;
      shown = parts.length;
    } else {
      const only = (!searching && state.part) ? parts.find((p) => p.key === state.part) : null;
      const pool = only ? only.items : itemsFor(form, rec);
      for (const it of pool) {
        const fields = visibleFields(rec, it, rd);
        if (!fields.length) continue;
        const ij = itemJudge(rec, it, rd);
        if (state.filter === "empty" && (ij.manual || ij.filled === ij.total)) continue;
        if (state.filter === "ng" && ij.j !== "NG") continue;
        if (state.filter === "key" && !it.specialChar) continue;
        if (searching) {
          const hay = [it.no, it.name, it.specText, effSpecText(rec, it), it.process].join(" ").toLowerCase();
          if (!hay.includes(state.q.toLowerCase())) continue;
        }
        const proc = FormUtil.partKey(it);
        if (proc && proc !== lastProc) { items += `<div class="process">${esc(proc)}</div>`; lastProc = proc; }
        items += renderItem(rec, it, rd, edit);
        shown++;
      }
      if (!shown) items = `<p class="empty">조건에 맞는 항목이 없습니다.</p>`;
    }
    const prev = rd === "mid" ? "first" : rd === "last" ? "mid" : "";
    const statusBadge = rec.status === "final" ? `<span class="badge ok">검사 완료</span>` : `<span class="badge warn">진행 중</span>`;
    return `<div class="page-head insp-head">
        <div><div class="eyebrow"><a href="#/history">검사관리</a> · ${bName(rec.building)}</div>
          <h1>${esc(form.name)} ${statusBadge}</h1>
          <div class="muted">${esc((form.partName || "").replace(/\n/g, " / "))}</div>
          <div class="muted">${esc(rec.date)} · ${esc(rec.inspector || "-")}${rec.market ? " · " + (rec.market === "europe" ? "유럽" : "내수") + " 사양" : ""} <span id="saved-ind" class="saved"></span></div>
        </div>
        <div class="head-actions">
          <button class="btn" data-act="export" data-id="${rec.id}">엑셀</button>
          <a class="btn secondary" href="#/print/${rec.id}">인쇄</a>
        </div>
      </div>
      ${rec.remark ? `<div class="note">특이사항: ${esc(rec.remark)}</div>` : ""}
      ${edit ? "" : `<div class="note">${rec.status === "final" ? "검사 완료된 기록입니다. 고치려면 아래 '다시 진행'을 누르세요." : "보기 전용입니다 (역할: " + esc(state.profile.role) + ")."}</div>`}
      <div class="round-tabs">${tabs}</div>
      <div class="toolbar">
        <label class="time-box"><span>${RLABEL[rd]} 시각</span><span class="time-in"><input type="time" id="round-time" value="${esc(rec.times[rd] || "")}" ${edit ? "" : "disabled"}>${edit ? `<button class="btn ghost sm" data-act="time-now">지금</button>` : ""}</span></label>
        <input type="search" id="item-q" placeholder="항목, 공정, SPEC 검색" value="${esc(state.q)}">
      </div>
      <div class="toolbar">
        <div class="seg">${[["all", "전체"], ["empty", "미입력"], ["ng", "부적합"], ["key", "중점"]].map(([k, l]) => `<button data-act="filter" data-f="${k}" class="${state.filter === k ? "on" : ""}">${l}</button>`).join("")}</div>
        ${markets.length ? `<div class="seg">${[["domestic", "내수"], ["europe", "유럽"]].map(([k, l]) => `<button data-act="market" data-m="${k}" class="${rec.market === k ? "on" : ""}" ${edit ? "" : "disabled"}>${l}</button>`).join("")}</div>` : ""}
        ${prev && edit ? `<button class="btn ghost sm" data-act="copy-prev" data-from="${prev}">${RLABEL[prev]} 값 복사</button>` : ""}
      </div>
      ${edit ? `<details class="keys-legend" open><summary>${showList ? "키패드: 1-9 부품 선택  ·  Enter 열기" : "키패드: Enter 다음  ·  + 이전  ·  − 부호  ·  * 적합  ·  / 부적합  ·  Backspace(빈칸) 부품 목록"}</summary></details>` : ""}
      ${multi && !showList ? `<div class="part-nav">
        <button type="button" class="btn secondary" data-act="part-list">부품 목록</button>
        ${(() => { const i = Math.max(0, parts.findIndex((p) => p.key === state.part)); 
          const prevP = i > 0 ? parts[i - 1] : null, nextP = (!searching && i < parts.length - 1) ? parts[i + 1] : null;
          return `${prevP ? `<button type="button" class="btn ghost" data-act="part" data-part="${esc(prevP.key)}">이전: ${esc(prevP.name)}</button>` : ""}
          ${nextP ? `<button type="button" class="btn ghost" data-act="part" data-part="${esc(nextP.key)}">다음: ${esc(nextP.name)}</button>` : ""}`;
        })()}
      </div>` : ""}
      <div class="items">${items}</div>
      ${showList ? "" : renderRecordFoot(rec, form, j, edit)}`;
  }

  function judgeLabel(j) { return j === "OK" ? "적합" : j === "NG" ? "부적합" : j === "?" ? "판정 필요" : "미검사"; }

  /* ---------- NG evidence photos: kept on this device only (separate IndexedDB meta, never in the synced record) ---------- */
  const ngpCache = {};
  async function loadNgPhotos(recId) {
    if (!ngpCache[recId]) {
      let m = null;
      try { m = await PatrolDB.getMeta("ngphotos:" + recId, null); } catch (e) { m = null; }
      ngpCache[recId] = (m && typeof m === "object" && !Array.isArray(m)) ? m : {};
    }
    return ngpCache[recId];
  }
  function ngPhotoList(rec, key) {
    const m = rec && ngpCache[rec.id];
    const a = m && m[key];
    return Array.isArray(a) ? a : [];
  }
  async function saveNgPhotos(recId) {
    await PatrolDB.setMeta("ngphotos:" + recId, ngpCache[recId] || {});
  }
  function ngPhotoBlock(rec, it, rd, edit) {
    const key = ikey(it, rd);
    const ids = ngPhotoList(rec, key);
    const ng = itemJudge(rec, it, rd).j === "NG";
    if (!ng && !ids.length) return `<div class="ng-photo" data-ngp="${esc(key)}" hidden></div>`;
    const thumbs = ids.map((pid) => `<span class="ph"><img data-photo="${esc(pid)}" data-act="photo-view" alt="부적합 사진">${edit ? `<button type="button" class="ph-x" data-act="ng-photo-del" data-key="${esc(key)}" data-id="${esc(pid)}" title="삭제">×</button>` : ""}</span>`).join("");
    const add = edit && ng && ids.length < MAX_NG_PHOTOS
      ? `<label class="btn ghost sm file-btn ng-add">📷 부적합 사진<input type="file" accept="image/*" capture="environment" data-act="ng-photo" data-key="${esc(key)}"></label>` : "";
    return `<div class="ng-photo" data-ngp="${esc(key)}">
      <div class="ng-photo-h"><span>부적합 사진${ids.length ? ` ${ids.length}/${MAX_NG_PHOTOS}` : ""}</span><small>이 기기에만 저장</small></div>
      <div class="photo-row">${thumbs}${add}</div>
    </div>`;
  }
  function splitItemKey(key) {
    const i = String(key).lastIndexOf("|");
    return [String(key).slice(0, i), String(key).slice(i + 1)];
  }
  async function refreshNgPhoto(key) {
    const rec = state.rec;
    const box = $(`#app .ng-photo[data-ngp="${CSS.escape(key)}"]`);
    if (!rec || !box) return;
    const [itemId, rd] = splitItemKey(key);
    const it = findItem(itemId);
    if (!it || rd !== state.round) return;
    const sig = (itemJudge(rec, it, rd).j === "NG" ? "1" : "0") + ":" + ngPhotoList(rec, key).join(",");
    if (box.dataset.sig === sig) return;
    const holder = document.createElement("div");
    holder.innerHTML = ngPhotoBlock(rec, it, rd, canEdit(rec));
    const nb = holder.firstElementChild;
    nb.dataset.sig = sig;
    box.replaceWith(nb);
    loadPhotos();
  }

  function renderItem(rec, it, rd, edit) {
    const ij = itemJudge(rec, it, rd);
    const spec = effSpecText(rec, it);
    const changed = rec.specs && rec.specs[it.id] != null;
    const dis = edit ? "" : "disabled";
    let body = "";
    const subs = it.subfields.filter((sf) => sfVisible(rec, sf) && ((sf.rounds && sf.rounds[rd]) || []).length);
    const sampleLetter = (sf) => { const s = String((sf && sf.sample) || "").trim(); return /^[A-D]$/.test(s) ? s : ""; };
    const sideOf = (sf) => { const spec = (sf && sf.specText) || it.specText || ""; return (spec.match(/\(?(앞|뒤)\)?/) || [])[1] || ""; };
    const renderSub = (sf, tagText) => {
      const fields = sf.rounds[rd];
      let subSpecText = !changed && sf.specText && sf.specText !== it.specText ? sf.specText : "";
      if (subSpecText && /(앞|뒤)/.test(tagText || "")) subSpecText = subSpecText.replace(/\s*[（(]?[앞뒤][）)]?/g, " ").replace(/\s+/g, " ").trim();
      const subSpec = subSpecText ? `<span class="sub-spec">${esc(subSpecText)}</span>` : "";
      let inputs;
      if (it.inputType === "okng") {
        const f = fields[0], v = (getVal(rec, it.sheet, f.addr) || {}).value || "";
        inputs = `<div class="okng">
          <button class="ok ${v === "OK" ? "on" : ""}" data-act="okng" data-item="${esc(it.id)}" data-addr="${f.addr}" data-v="OK" ${dis}>OK</button>
          <button class="ng ${v === "NG" ? "on" : ""}" data-act="okng" data-item="${esc(it.id)}" data-addr="${f.addr}" data-v="NG" ${dis}>NG</button></div>`;
      } else {
        inputs = `<div class="inputs">` + fields.map((f) => {
          const cur = getVal(rec, it.sheet, f.addr) || {};
          const v = cur.value ?? "", jj = cur.judgment || "";
          const pre = (f.preprint || f.token || "").replace(/\s+/g, "");
          const lab = pre && !/^[0-9]/.test(pre) ? `<span class="pre-lab">${esc(pre)}</span>` : "";
          return `<span class="in-wrap">${lab}<input type="text" inputmode="decimal" enterkeyhint="next" autocomplete="off" data-act="num" data-item="${esc(it.id)}" data-addr="${f.addr}" data-before="${esc(v)}" class="num ${jj === "OK" ? "ok" : jj === "NG" ? "ng" : ""}" value="${esc(v)}" ${dis}>${edit ? `<button class="pm" data-act="neg" tabindex="-1" title="부호 바꾸기">±</button>` : ""}</span>`;
        }).join("") + `</div>`;
      }
      return `<div class="subrow">${tagText || subSpec ? `<div class="tag">${esc(tagText)} ${subSpec}</div>` : ""}${inputs}</div>`;
    };
    const letters = [...new Set(subs.map(sampleLetter).filter(Boolean))];
    const sides = [...new Set(subs.map(sideOf).filter(Boolean))];
    if (letters.length >= 2 && sides.length >= 2) {
      const sideRank = (s) => (s === "앞" ? 0 : s === "뒤" ? 1 : 2);
      for (const letter of letters.sort()) {
        const group = subs.filter((sf) => sampleLetter(sf) === letter).sort((a, b) => sideRank(sideOf(a)) - sideRank(sideOf(b)));
        body += `<div class="sample-block"><div class="sample-head">시료 ${esc(letter)}</div>`;
        for (const sf of group) body += renderSub(sf, sideOf(sf));
        body += `</div>`;
      }
      for (const sf of subs.filter((sf) => !sampleLetter(sf))) body += renderSub(sf, FormUtil.sfTag(sf, it));
    } else {
      for (const sf of subs) body += renderSub(sf, FormUtil.sfTag(sf, it));
    }
        const remark = it.remarkCell ? ((rec.remarks[it.sheet] || {})[it.remarkCell] || "") : "";
    const mj = (rec.manual || {})[ikey(it, rd)] || "";
    return `<article class="item-card j-${ij.j === "NG" ? "ng" : ij.j === "OK" ? "ok" : "none"}" data-item="${esc(it.id)}">
      <div class="item-left">
        <div class="no">${it.no != null ? esc(it.no) : ""}${it.specialChar ? ` <span class="star" title="중점 관리">★중점</span>` : ""}</div>
        <h3>${esc(it.name || "(항목)")}</h3>
        <div class="spec">${esc(spec)}${changed ? ` <span class="badge warn" title="기준정보에서 변경된 SPEC (원래: ${esc(it.specText)})">변경</span>` : ""}</div>
        ${(it.notes && it.notes.length) ? `<div class="note tight">${esc(it.notes.join(" · "))}</div>` : ""}
      </div>
      <div class="item-right">
        <div class="judge-line"><span>측정값</span><b class="jl ${ij.j === "NG" ? "ng" : ij.j === "OK" ? "ok" : ""}" data-jl="${esc(it.id)}">${judgeLabel(ij.j)}${ij.manual ? " (수동)" : ""}</b></div>
        ${body}
        <div class="seg seg3">
          <button data-act="manual" data-item="${esc(it.id)}" data-j="OK" class="${mj === "OK" ? "on ok" : ""}" ${dis}>적합</button>
          <button data-act="manual" data-item="${esc(it.id)}" data-j="NG" class="${mj === "NG" ? "on ng" : ""}" ${dis}>부적합</button>
          <button data-act="manual" data-item="${esc(it.id)}" data-j="" class="${!mj ? "on" : ""}" ${dis}>자동</button>
        </div>
        ${ngPhotoBlock(rec, it, rd, edit)}
        ${it.remarkCell ? `<input type="text" class="remark" placeholder="비고" data-act="remark" data-item="${esc(it.id)}" data-before="${esc(remark)}" value="${esc(remark)}" ${dis}>` : ""}
      </div>
    </article>`;
  }

  function renderRecordFoot(rec, form, j, edit) {
    const dis = edit ? "" : "disabled";
    const photos = rec.photos || [];
    const log = (rec.changes || []).slice(-30).reverse();
    return `<section class="panel foot-panel">
      <div class="panel-h"><h2>종합 판정 · 서명</h2></div>
      <div class="pad">
        <div class="seg seg3 big">
          <button data-act="overall" data-j="OK" class="${rec.judgmentManual && rec.judgment === "OK" ? "on ok" : ""}" ${dis}>합격(OK)</button>
          <button data-act="overall" data-j="NG" class="${rec.judgmentManual && rec.judgment === "NG" ? "on ng" : ""}" ${dis}>불합격(NG)</button>
          <button data-act="overall" data-j="" class="${!rec.judgmentManual ? "on" : ""}" ${dis}>자동: ${esc(autoJudgment(rec) || "미정")}</button>
        </div>
        <p class="muted">인쇄·엑셀 판정 칸: <b>${esc(j || "(빈칸)")}</b></p>
        <div class="row3">
          <label class="field"><span>작성</span><input type="text" data-act="sign" data-k="write" value="${esc(rec.signs.write || "")}" ${dis}></label>
          <label class="field"><span>검토</span><input type="text" data-act="sign" data-k="review" value="${esc(rec.signs.review || "")}" ${dis}></label>
          <label class="field"><span>승인</span><input type="text" data-act="sign" data-k="approve" value="${esc(rec.signs.approve || "")}" ${dis}></label>
        </div>
        <label class="field"><span>특이사항</span><textarea data-act="rec-remark" rows="2" ${dis}>${esc(rec.remark || "")}</textarea></label>
        <div class="field"><span class="lab">사진 (${photos.length}/${MAX_PHOTOS})</span>
          <div class="photo-row">${photos.map((pid) => `<span class="ph"><img data-photo="${esc(pid)}" alt="사진">${edit ? `<button class="ph-x" data-act="photo-del" data-id="${esc(pid)}" title="삭제">×</button>` : ""}</span>`).join("")}
          ${edit && photos.length < MAX_PHOTOS ? `<label class="btn ghost file-btn">사진 추가<input type="file" accept="image/*" capture="environment" data-act="photo"></label>` : ""}</div>
        </div>
        <div class="stack-row">
          ${edit ? `<button class="btn ok" data-act="finalize">검사 완료</button>` : ""}
          ${rec.status === "final" && canReopen(rec) ? `<button class="btn secondary" data-act="reopen">다시 진행</button>` : ""}
          <a class="btn secondary" href="#/print/${rec.id}">인쇄</a>
          <button class="btn secondary" data-act="export" data-id="${rec.id}">엑셀 저장</button>
          ${(isManager() || (edit && rec.inspector === state.profile.name)) ? `<button class="btn danger ghost-danger" data-act="delete" data-id="${rec.id}">삭제</button>` : ""}
        </div>
      </div>
      <details class="pad changes"><summary>변경 이력 (${(rec.changes || []).length})</summary>
        ${log.length ? `<table class="mini"><tr><th>시각</th><th>사람</th><th>항목</th><th>전</th><th>후</th></tr>${log.map((c) => `<tr><td>${fmtTime(c.at)}</td><td>${esc(c.by)}</td><td>${esc(changeLabel(rec, c.key))}</td><td>${esc(c.before)}</td><td>${esc(c.after)}</td></tr>`).join("")}</table>` : `<p class="muted">아직 없습니다.</p>`}
      </details>
    </section>`;
  }
  function changeLabel(rec, key) {
    const [kind, id, x] = String(key).split("|");
    const it = itemIndex[id];
    const n = it ? `${it.no != null ? it.no + ". " : ""}${it.name}` : id || "";
    if (kind === "v") return `${n} ${x || ""}`;
    if (kind === "m") return `${n} 판정(${RLABEL[x] || x})`;
    if (kind === "r") return `${n} 비고`;
    return key;
  }

  /* ---------- 검사 관리 ---------- */
  async function viewHistory() {
    const h = state.hist;
    let rows = (await PatrolDB.listRecords()).filter((r) => r.building === state.building);
    if (h.from) rows = rows.filter((r) => r.date >= h.from);
    if (h.to) rows = rows.filter((r) => r.date <= h.to);
    if (h.formId) rows = rows.filter((r) => r.formId === h.formId);
    if (h.status === "draft") rows = rows.filter((r) => r.status !== "final");
    if (h.status === "final") rows = rows.filter((r) => r.status === "final");
    if (h.status === "ng") rows = rows.filter((r) => effJudgment(r) === "NG");
    if (h.q) { const q = h.q.toLowerCase(); rows = rows.filter((r) => [r.date, r.inspector, r.remark, formById(r.formId)?.name].join(" ").toLowerCase().includes(q)); }
    const forms = formsFor(state.building);
    const list = rows.length ? rows.map((r) => {
      const s = recStats(r), j = effJudgment(r), f = formById(r.formId);
      return `<div class="h-row">
        <a class="h-main" href="#/inspect/${r.id}"><b>${esc(f ? f.name : r.formId)}</b><span class="muted">${esc(r.date)} · ${esc(r.inspector || "-")} · ${s.done}/${s.total}${r.market ? " · " + (r.market === "europe" ? "유럽" : "내수") : ""}</span></a>
        <span class="h-badges">${r.status === "final" ? `<span class="badge ok">완료</span>` : `<span class="badge warn">진행</span>`}${j ? `<span class="badge ${j === "NG" ? "ng" : "ok"}">${j}</span>` : ""}${Sync.isDirty(r) && Sync.cfg().url ? `<span class="badge off" title="아직 서버에 안 올라감">대기</span>` : ""}</span>
        <span class="h-acts"><a class="btn ghost sm" href="#/print/${r.id}">인쇄</a><button class="btn ghost sm" data-act="export" data-id="${r.id}">엑셀</button></span>
      </div>`;
    }).join("") : `<p class="empty">조건에 맞는 검사가 없습니다.</p>`;
    return `<div class="page-head"><div><div class="eyebrow">검사관리</div><h1>검사 기록</h1></div><div class="head-actions"><a class="btn" href="#/register">검사 등록</a></div></div>
      <div class="card filters">
        <label class="field"><span>시작일</span><input type="date" data-h="from" value="${esc(h.from)}"></label>
        <label class="field"><span>종료일</span><input type="date" data-h="to" value="${esc(h.to)}"></label>
        <label class="field"><span>차종</span><select data-h="formId"><option value="">전체</option>${forms.map((f) => `<option value="${esc(f.id)}" ${h.formId === f.id ? "selected" : ""}>${esc(f.name)}</option>`).join("")}</select></label>
        <label class="field"><span>상태</span><select data-h="status">${[["", "전체"], ["draft", "진행 중"], ["final", "완료"], ["ng", "NG 판정"]].map(([k, l]) => `<option value="${k}" ${h.status === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label class="field grow"><span>검색</span><input type="search" data-h="q" value="${esc(h.q)}" placeholder="날짜, 검사자, 특이사항"></label>
      </div>
      <div class="panel">${list}</div>`;
  }

  /* ---------- 부적합 관리 ---------- */
  async function viewIssues() {
    const recs = (await PatrolDB.listRecords()).filter((r) => r.building === state.building);
    const all = [];
    for (const r of recs) { await loadNgPhotos(r.id); for (const n of ngList(r)) all.push({ r, n }); }
    const f = state.issueFilter;
    const list = all.filter(({ n }) => f === "all" || (f === "open" ? !n.issue.closed : !!n.issue.closed));
    const body = list.length ? list.map(({ r, n }) => {
      const k = r.id + "::" + n.key;
      const open = state.openIssue === k;
      const is = n.issue;
      const st = is.closed ? `<span class="badge ok">조치 완료</span>` : is.action ? `<span class="badge warn">조치 중</span>` : `<span class="badge ng">미조치</span>`;
      const spec = effSpecText(r, n.it);
      const recheckJ = is.recheck ? SpecUtil.judgeValue(is.recheck, specsFor(r, n.it, n.it.subfields[0])) : "";
      const editable = state.profile.role !== "조회";
      return `<div class="issue ${open ? "open" : ""}">
        <button class="issue-h" data-act="toggle-issue" data-k="${esc(k)}">
          <span><b>${esc(formById(r.formId)?.name || "")} · ${esc(n.it.no != null ? n.it.no + ". " : "")}${esc(n.it.name)}</b>
          <span class="muted">${esc(r.date)} · ${RLABEL[n.rd]} · 측정 ${esc(n.values.join(", ") || "수동 NG")} · SPEC ${esc(spec)}</span></span>${st}
        </button>
        ${open ? `<div class="issue-b" data-rid="${esc(r.id)}" data-key="${esc(n.key)}">
          <div class="row2"><label class="field"><span>부적합 내용</span><input type="text" data-iss="detail" value="${esc(is.detail || "")}" ${editable ? "" : "disabled"}></label>
          <label class="field"><span>발생 공정</span><input type="text" data-iss="process" value="${esc(is.process || n.it.process || "")}" ${editable ? "" : "disabled"}></label></div>
          <label class="field"><span>조치 내용</span><textarea data-iss="action" rows="2" ${editable ? "" : "disabled"}>${esc(is.action || "")}</textarea></label>
          <div class="row2"><label class="field"><span>재검사 값</span><input type="text" inputmode="decimal" data-iss="recheck" value="${esc(is.recheck || "")}" ${editable ? "" : "disabled"}></label>
          <div class="field"><span class="lab">재검사 판정</span><b class="jl ${recheckJ === "OK" ? "ok" : recheckJ === "NG" ? "ng" : ""}">${recheckJ === "OK" ? "적합" : recheckJ === "NG" ? "부적합" : recheckJ === "unknown" ? "판정 필요" : "-"}</b></div></div>
          ${(() => { const ids = ngPhotoList(r, n.key); return ids.length ? `<div class="field"><span class="lab">부적합 사진 (이 기기에만 저장)</span><div class="photo-row">${ids.map((pid) => `<span class="ph"><img data-photo="${esc(pid)}" data-act="photo-view" alt="부적합 사진"></span>`).join("")}</div></div>` : ""; })()}
          <div class="field"><span class="lab">조치 사진 (${(is.photos || []).length}/${MAX_PHOTOS})</span><div class="photo-row">${(is.photos || []).map((p) => `<span class="ph"><img data-photo="${esc(p)}" alt="사진"></span>`).join("")}
            ${editable && (is.photos || []).length < MAX_PHOTOS ? `<label class="btn ghost file-btn">사진 추가<input type="file" accept="image/*" capture="environment" data-act="issue-photo"></label>` : ""}</div></div>
          <div class="stack-row">${editable ? (is.closed ? `<button class="btn secondary" data-act="issue-close" data-v="0">다시 열기</button>` : `<button class="btn ok" data-act="issue-close" data-v="1">조치 완료</button>`) : ""}
            <a class="btn ghost" href="#/inspect/${r.id}">검사 열기</a></div>
          ${is.updatedAt ? `<p class="muted">마지막 수정 ${fmtTime(is.updatedAt)} ${esc(is.by || "")}</p>` : ""}
        </div>` : ""}
      </div>`;
    }).join("") : `<p class="empty">해당하는 부적합이 없습니다.</p>`;
    return `<div class="page-head"><div><div class="eyebrow">품질</div><h1>부적합 관리</h1></div></div>
      <div class="seg">${[["open", "미조치/조치 중"], ["closed", "조치 완료"], ["all", "전체"]].map(([k, l]) => `<button data-act="issue-filter" data-f="${k}" class="${f === k ? "on" : ""}">${l}</button>`).join("")}</div>
      <p class="muted">검사 입력에서 부적합(NG)이 나온 항목이 자동으로 여기에 올라옵니다.</p>
      <div class="panel">${body}</div>`;
  }

  async function saveIssue(rid, key, patch) {
    const rec = state.rec && state.rec.id === rid ? state.rec : await PatrolDB.getRecord(rid);
    if (rec !== state.rec) { state.rec = rec; snap(rec); }
    rec.issues = rec.issues || {};
    rec.issues[key] = Object.assign({}, rec.issues[key] || {}, patch, { updatedAt: new Date().toISOString(), by: state.profile.name || "" });
    await persist(rec, { quiet: true });
    return rec;
  }

  /* ---------- 기준정보 ---------- */
  function viewStandards() {
    const forms = formsFor(state.building);
    const form = forms.find((f) => f.id === state.stdFormId) || forms[0];
    const ed = canSpec();
    const log = (state.standards.log || []).filter((l) => itemIndex[l.itemId] && itemIndex[l.itemId].sheet && form.sheets.includes(itemIndex[l.itemId].sheet)).slice(-50).reverse();
    return `<div class="page-head"><div><div class="eyebrow">기준</div><h1>기준정보 (SPEC)</h1></div></div>
      <div class="card">
        <label class="field"><span>차종</span><select id="std-form">${forms.map((f) => `<option value="${esc(f.id)}" ${f.id === form.id ? "selected" : ""}>${esc(f.name)}</option>`).join("")}</select></label>
        <p class="muted">${ed ? "SPEC을 고치면 <b>앞으로 등록하는 검사</b>부터 적용됩니다. 이미 등록된 검사는 그때 기준을 그대로 씁니다." : "SPEC 수정은 관리자만 할 수 있습니다."}</p>
      </div>
      <div class="panel">${itemsFor(form, null).map((it) => {
        const o = overrideText(it.id);
        return `<div class="std-row">
          <div class="std-name"><b>${esc(it.no != null ? it.no + ". " : "")}${esc(it.name)}</b><span class="muted">${esc(it.process || "")}</span></div>
          <div class="std-spec"><span class="muted">원래: ${esc(it.specText || "-")}</span>
            ${ed ? `<span class="std-edit"><input type="text" data-std="${esc(it.id)}" value="${esc(o ?? it.specText ?? "")}"><button class="btn sm" data-act="std-save" data-id="${esc(it.id)}">저장</button></span>` : `<b>${esc(o ?? it.specText ?? "")}</b>`}
            ${o != null ? `<span class="badge warn">변경됨</span>` : ""}
          </div></div>`;
      }).join("")}</div>
      <section class="panel"><div class="panel-h"><h2>변경 이력</h2></div>
        ${log.length ? `<table class="mini"><tr><th>시각</th><th>사람</th><th>항목</th><th>전</th><th>후</th><th>사유</th></tr>${log.map((l) => `<tr><td>${fmtTime(l.at)}</td><td>${esc(l.by)}</td><td>${esc(itemIndex[l.itemId].name)}</td><td>${esc(l.before)}</td><td>${esc(l.after)}</td><td>${esc(l.reason)}</td></tr>`).join("")}</table>` : `<p class="empty">변경 이력이 없습니다.</p>`}
      </section>`;
  }

  /* ---------- 설정 · 데이터 ---------- */
  async function viewSettings() {
    const c = Sync.cfg();
    const p = state.profile;
    const counts = (await PatrolDB.listRecords()).length;
    return `<div class="page-head"><div><div class="eyebrow">설정</div><h1>설정 · 데이터</h1></div></div>
      <div class="m-only card"><a class="btn ghost wide" href="#/standards">기준정보 (SPEC)</a></div>
      <section class="panel"><div class="panel-h"><h2>사용자 (이 기기)</h2></div><div class="pad">
        <div class="row2"><label class="field"><span>이름</span><input type="text" id="p-name" value="${esc(p.name)}"></label>
        <label class="field"><span>역할</span><select id="p-role">${ROLES.map((r) => `<option ${p.role === r ? "selected" : ""}>${r}</option>`).join("")}</select></label></div>
        <p class="muted">관리자: 모두 가능 · 품질팀: SPEC 수정 빼고 가능 · 현장 검사자: 내 검사만 수정 · 조회: 보기만</p>
        <button class="btn" data-act="save-profile">저장</button>
      </div></section>
      <section class="panel"><div class="panel-h"><h2>휴대전화 ↔ PC 동기화</h2></div>
        <div class="pad">
        <p>한 번 연결하면, 저장할 때와 앱을 열 때 기록이 구글 시트로 맞춰집니다. 준비 방법은 PC 폴더의 <b>구글시트/사용법.txt</b>를 보세요.</p>
        <label class="field"><span>웹 앱 주소</span><input type="url" id="s-url" value="${esc(c.url)}" placeholder="https://script.google.com/macros/s/…/exec"></label>
        <label class="field"><span>동기화 비밀번호</span><input type="password" id="s-pw" value="" placeholder="${Sync.hasOwnPassword() ? "저장됨 (바꿀 때만 입력)" : "시트에서 정한 비밀번호"}" autocomplete="off"></label>
        <div class="stack-row"><button class="btn" data-act="sync-save">저장 후 연결 확인</button><button class="btn secondary" data-act="sync-now">지금 동기화</button>${c.url ? `<button class="btn ghost" data-act="sync-off">동기화 끄기</button>` : ""}</div>
        ${state.sync.error ? `<p class="muted">마지막 오류: ${esc(syncErr(state.sync.error))}</p>` : ""}
        ${c.url ? `<div class="sync-qr-box"><p class="muted">휴대전화으로 아래 무늬를 찍으면, 공개 사이트에서 잠금 비밀번호를 연 뒤 동기화 주소가 들어갑니다.</p><div id="sync-qr"></div></div>` : ""}
        </div>
      </section>
      <section class="panel"><div class="panel-h"><h2>화면</h2></div><div class="pad">
        <div class="stack-row"><button type="button" class="btn secondary glove-set ${state.glove ? "on" : ""}" data-act="glove" aria-pressed="${state.glove ? "true" : "false"}">장갑 모드: ${state.glove ? "켜짐" : "꺼짐"}</button></div>
        <p class="muted">켜면 입력칸과 버튼이 커져서 장갑을 끼고도 누르기 쉽습니다. 이 기기에만 저장되고, 인쇄·엑셀은 바뀌지 않습니다.</p>
      </div></section>
      <section class="panel"><div class="panel-h"><h2>백업 · 복원 (JSON)</h2></div><div class="pad">
        <p class="muted">이 기기의 검사 ${counts}건, 기준정보, 사진을 파일 하나로 저장합니다.</p>
        <div class="stack-row"><button class="btn" data-act="backup">백업 파일 저장</button>
        <label class="btn secondary file-btn">백업 파일 불러오기<input type="file" accept="application/json,.json" data-act="restore"></label></div>
        <p class="muted">불러오면 같은 검사는 더 최근에 고친 쪽이 남습니다.</p>
      </div></section>
      ${DataSource.mode === "public" ? `<section class="panel"><div class="pad"><button class="btn ghost" data-act="lock">이 기기에서 잠그기 (비밀번호 잊기)</button></div></section>` : ""}
      <p class="muted center">순회검사 앱 v${VERSION} · ${DataSource.mode === "local" ? "PC 로컬 모드" : "웹 모드"}</p>`;
  }
  function syncErr(code) {
    return ({ unauthorized: "비밀번호가 맞지 않습니다", no_password_set: "Apps Script에 APP_PASSWORD가 없습니다", no_url: "주소가 없습니다", bad_response: "주소가 웹 앱 주소가 아닙니다" })[code] || code;
  }

  /* ---------- 인쇄 ---------- */
  async function viewPrint(id) {
    const rec = await PatrolDB.getRecord(id);
    if (!rec) return `<div class="wrap"><p>기록이 없습니다.</p><a href="#/history">돌아가기</a></div>`;
    const form = formById(rec.formId);
    const out = PrintEngine.renderRecord(rec, state.forms, state.layouts, form ? PrintEngine.sheetsForRecord(form, rec) : []);
    return `<div class="print-preview-wrap">
      <div class="no-print print-bar">
        <a class="btn ghost" href="#/inspect/${rec.id}">← 돌아가기</a>
        <button class="btn" data-act="do-print">인쇄</button>
        <button class="btn secondary" data-act="export" data-id="${rec.id}">엑셀 저장</button>
        <span class="muted">${esc(form ? form.name : "")} · ${esc(rec.date)} · A4 세로</span>
      </div>
      <div class="print-root">${out.html || "<p>인쇄할 시트가 없습니다.</p>"}</div>
    </div>`;
  }

  /* ---------- events ---------- */
  function findItem(id) { return itemIndex[id]; }

  async function onClick(e) {
    const btn = e.target.closest("[data-act]");
    if (!btn || btn.disabled) return;
    const act = btn.dataset.act;
    if (btn.tagName === "INPUT" || btn.tagName === "TEXTAREA" || btn.tagName === "SELECT") return;
    const rec = state.rec;
    if (act === "ng-photo") return;   // file input inside a label: let the picker open
    switch (act) {
      case "bld":
        state.building = btn.dataset.b; lsSet("patrol.building", state.building);
        if (["inspect", "print"].includes(state.route.name)) return go("#/");
        return render();
      case "glove": setGlove(!state.glove); return;
      case "photo-view": return openPhotoViewer(btn.dataset.photo || (btn.querySelector("img") && btn.querySelector("img").dataset.photo));
      case "photo-viewer-close": return closePhotoViewer();
      case "ng-photo-del": {
        const key = btn.dataset.key, pid = btn.dataset.id;
        if (!rec || !confirm("이 부적합 사진을 지울까요?")) return;
        const m = await loadNgPhotos(rec.id);
        m[key] = (m[key] || []).filter((x) => x !== pid);
        if (!m[key].length) delete m[key];
        await saveNgPhotos(rec.id);
        closePhotoViewer();
        await refreshNgPhoto(key);
        toast("사진을 지웠습니다");
        return;
      }
      case "sync-now": {
        const r = await Sync.syncNow();
        if (r.skipped) toast("설정에서 동기화 주소를 먼저 넣어 주세요");
        else if (r.error) toast("동기화 실패: " + syncErr(r.error));
        else if (!r.busy && !r.offline) toast(`동기화 완료 (올림 ${r.pushed} · 받음 ${r.pulled})`);
        return;
      }
      case "register": return doRegister();
      case "r-market":
        $$('[data-act="r-market"]').forEach((b) => b.classList.toggle("on", b === btn)); return;
      case "round": state.round = btn.dataset.r; return rerenderKeep();
      case "filter": state.filter = btn.dataset.f; return rerenderKeep();
      case "part": state.part = btn.dataset.part; state._partSel = null; state._focusFirst = true; return rerenderKeep();
      case "part-list": state.part = null; state._partSel = null; return rerenderKeep();
      case "market": logChange(rec, "market", rec.market, btn.dataset.m); rec.market = btn.dataset.m; await persist(); return rerenderKeep();
      case "time-now": {
        const el = $("#round-time"); el.value = nowHM();
        logChange(rec, "time|" + state.round, rec.times[state.round], el.value);
        rec.times[state.round] = el.value; await persist(); return;
      }
      case "copy-prev": return copyPrev(btn.dataset.from);
      case "neg": {
        const input = btn.parentElement.querySelector("input.num");
        if (!input || input.disabled) return;
        const v = input.value.trim();
        input.value = v.startsWith("-") ? v.slice(1) : "-" + v;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
        input.focus();
        return;
      }
      case "okng": {
        const it = findItem(btn.dataset.item);
        const cur = getVal(rec, it.sheet, btn.dataset.addr) || {};
        const v = cur.value === btn.dataset.v ? "" : btn.dataset.v;
        logChange(rec, `v|${it.id}|${btn.dataset.addr}`, cur.value, v);
        setVal(rec, it.sheet, btn.dataset.addr, v, v);
        await persist(); return rerenderKeep();
      }
      case "manual": {
        const it = findItem(btn.dataset.item), k = ikey(it, state.round);
        rec.manual = rec.manual || {};
        logChange(rec, `m|${it.id}|${state.round}`, rec.manual[k] || "자동", btn.dataset.j || "자동");
        if (btn.dataset.j) rec.manual[k] = btn.dataset.j; else delete rec.manual[k];
        await persist(); return rerenderKeep();
      }
      case "overall":
        logChange(rec, "judgment", effJudgment(rec), btn.dataset.j || "자동");
        rec.judgmentManual = !!btn.dataset.j; rec.judgment = btn.dataset.j;
        await persist(); return rerenderKeep();
      case "finalize": {
        const s = recStats(rec);
        if (s.done < s.total && !confirm(`아직 ${s.total - s.done}개 항목이 비어 있습니다. 그래도 검사 완료할까요?`)) return;
        rec.status = "final"; logChange(rec, "status", "진행", "완료");
        await persist(); toast("검사 완료로 저장했습니다"); return rerenderKeep();
      }
      case "reopen": rec.status = "draft"; logChange(rec, "status", "완료", "진행"); await persist(); return rerenderKeep();
      case "delete": {
        if (!confirm("이 검사 기록을 삭제할까요? (동기화된 다른 기기에서도 지워집니다)")) return;
        const r = await PatrolDB.getRecord(btn.dataset.id);
        r.deleted = true; await persist(r, { quiet: true }); state.rec = null;
        toast("삭제했습니다"); return go("#/history");
      }
      case "photo-del": {
        if (!confirm("사진을 뺄까요?")) return;
        rec.photos = (rec.photos || []).filter((p) => p !== btn.dataset.id);
        await persist(); return rerenderKeep();
      }
      case "export": return doExport(btn.dataset.id);
      case "do-print": return window.print();
      case "toggle-issue": state.openIssue = state.openIssue === btn.dataset.k ? "" : btn.dataset.k; return rerenderKeep();
      case "open-issue": state.issueFilter = "open"; state.openIssue = btn.dataset.k; return;
      case "issue-filter": state.issueFilter = btn.dataset.f; return render();
      case "issue-close": {
        const box = btn.closest(".issue-b");
        await saveIssue(box.dataset.rid, box.dataset.key, { closed: btn.dataset.v === "1" });
        toast(btn.dataset.v === "1" ? "조치 완료" : "다시 열었습니다"); return rerenderKeep();
      }
      case "std-save": {
        const id = btn.dataset.id;
        const input = $(`[data-std="${CSS.escape(id)}"]`);
        const text = input.value.trim();
        const it = itemIndex[id];
        if (text && text !== it.specText && !SpecUtil.parseSpecText(text).length && !confirm("이 SPEC은 숫자 판정이 안 되어 수동 판정(적합/부적합 버튼)이 됩니다. 저장할까요?")) return;
        const reason = prompt("변경 사유 (선택)", "") ?? null;
        if (reason === null) return;
        if (await setOverride(id, text, reason)) toast("SPEC을 저장했습니다. 다음 검사부터 적용됩니다");
        return rerenderKeep();
      }
      case "save-profile":
        state.profile = { name: $("#p-name").value.trim(), role: $("#p-role").value }; saveProfile();
        toast("저장했습니다"); return render();
      case "sync-save": {
        const url = $("#s-url").value.trim();
        const pw = $("#s-pw").value;
        if (!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(url) && !/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(url)) {
          if (!confirm("주소가 보통의 Apps Script 웹 앱 주소(…/exec)와 다릅니다. 그래도 저장할까요?")) return;
        }
        try {
          await Sync.test(url, pw || Sync.cfg().password);
          Sync.setConfig(url, pw ? pw : null);
          toast("연결 확인 완료");
          await Sync.syncNow();
        } catch (err) {
          toast("연결 실패: " + syncErr(err.code || err.message));
        }
        return render();
      }
      case "sync-off": Sync.setConfig("", ""); await Sync.syncNow(); return render();
      case "backup": return doBackup();
      case "lock": DataSource.forget(); location.reload(); return;
    }
  }

  function setVal(rec, sheet, addr, value, judgment, specs) {
    if (!rec.values[sheet]) rec.values[sheet] = {};
    if (value === "" || value == null) { delete rec.values[sheet][addr]; return; }
    if (judgment == null) judgment = SpecUtil.judgeValue(value, specs);
    rec.values[sheet][addr] = { value, judgment };
  }

  function specsForAddr(rec, it, addr) {
    for (const sf of it.subfields) for (const [rd] of ROUNDS) for (const f of (sf.rounds && sf.rounds[rd]) || []) if (f.addr === addr) return specsFor(rec, it, sf, f);
    return specsFor(rec, it, null);
  }

  function updateItemJudge(it) {
    const rec = state.rec;
    const ij = itemJudge(rec, it, state.round);
    const el = $(`[data-jl="${CSS.escape(it.id)}"]`);
    if (el) { el.textContent = judgeLabel(ij.j) + (ij.manual ? " (수동)" : ""); el.className = "jl " + (ij.j === "NG" ? "ng" : ij.j === "OK" ? "ok" : ""); }
    const card = el && el.closest(".item-card");
    if (card) card.className = `item-card j-${ij.j === "NG" ? "ng" : ij.j === "OK" ? "ok" : "none"}`;
    refreshNgPhoto(ikey(it, state.round));
    const form = formById(rec.formId);
    const tab = $(`[data-act="round"][data-r="${state.round}"] small`);
    if (tab && form) { const s = roundStats(rec, form, state.round); tab.textContent = `${s.done}/${s.total}`; }
  }

  function focusInput(el) {
    if (!el) return;
    el.focus();
    try { if (el.select) el.select(); } catch (err) { /* ignore */ }
    try { el.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" }); } catch (err) { /* ignore */ }
  }
  function applyPendingFocus() {
    let el = null;
    if (state._focusLast) {
      const all = $$("#app input.num:not([disabled])");
      el = all[all.length - 1] || $("#app .item-card .okng button");
      state._focusLast = null;
    } else if (state._focusFirst) {
      el = $("#app input.num:not([disabled])") || $("#app .item-card .okng button");
    } else if (state._focusItem) {
      const card = $(`.item-card[data-item="${CSS.escape(state._focusItem)}"]`);
      el = card && (card.querySelector("input.num:not([disabled])") || card.querySelector(".okng button"));
    }
    state._focusFirst = null;
    state._focusItem = null;
    if (el) focusInput(el);
  }
  function inspectNumInputs() { return $$("#app input.num:not([disabled])"); }
  function nextRoundOrStay() {
    const idx = ROUNDS.findIndex((x) => x[0] === state.round);
    if (idx >= 0 && idx < ROUNDS.length - 1) {
      state.round = ROUNDS[idx + 1][0];
      state._focusFirst = true;
      return true;
    }
    return false;
  }
  async function moveNum(from, dir) {
    const list = inspectNumInputs();
    const i = list.indexOf(from);
    if (i < 0) return;
    const nxt = list[i + dir];
    if (nxt) { focusInput(nxt); return; }
    const rec = state.rec, form = rec && formById(rec.formId);
    const parts = form ? partsFor(form, rec) : [];
    if (form && parts.length > 1) {
      const pi = Math.max(0, parts.findIndex((p) => p.key === state.part));
      if (dir > 0) {
        if (state.part && pi < parts.length - 1) { state.part = parts[pi + 1].key; state._focusFirst = true; await rerenderKeep(); return; }
        if (state.part) { state.part = null; await rerenderKeep(); return; }
      } else if (dir < 0 && state.part) {
        if (pi > 0) { state.part = parts[pi - 1].key; state._focusLast = true; await rerenderKeep(); return; }
        state.part = null; await rerenderKeep(); return;
      }
    }
    if (dir > 0 && nextRoundOrStay()) await rerenderKeep();
  }
  function goPartList() {
    if (!state.rec) return;
    const form = formById(state.rec.formId);
    if (!form || partsFor(form, state.rec).length < 2) return;
    state.part = null; state._partSel = null;
    return rerenderKeep();
  }
  async function markItemAndNext(card, j) {
    const rec = state.rec;
    if (!rec || !card) return;
    const it = findItem(card.dataset.item);
    if (!it) return;
    const k = ikey(it, state.round);
    rec.manual = rec.manual || {};
    logChange(rec, `m|${it.id}|${state.round}`, rec.manual[k] || "자동", j);
    rec.manual[k] = j;
    const cards = $$("#app .item-card");
    const ci = cards.indexOf(card);
    const next = cards[ci + 1];
    if (next) state._focusItem = next.dataset.item;
    else if (nextRoundOrStay()) { /* round advanced, first input */ }
    await persist();
    await rerenderKeep();
  }
  async function onKeyDown(e) {
    if (photoViewerOpen() && (e.code === "Escape" || e.key === "Escape")) { e.preventDefault(); closePhotoViewer(); return; }
    const rec = state.rec;
    if (!rec || !canEdit(rec) || e.ctrlKey || e.metaKey || e.altKey) return;
    const el = e.target;
    const typing = el && (el.id === "item-q" || el.id === "round-time" || el.tagName === "TEXTAREA" || (el.tagName === "INPUT" && el.dataset.act !== "num"));
    if (typing) return;
    const isNum = el && el.dataset && el.dataset.act === "num";
    const code = e.code;
    const form = formById(rec.formId);
    const parts = form ? partsFor(form, rec) : [];
    const onList = parts.length > 1 && !state.part && !(state.q && state.q.trim());
    if (onList) {
      const n = /^Digit([1-9])$/.test(code) ? +RegExp.$1 : (/^Numpad([1-9])$/.test(code) ? +RegExp.$1 : 0);
      if (n && parts[n - 1]) { e.preventDefault(); state.part = parts[n - 1].key; state._partSel = null; state._focusFirst = true; await rerenderKeep(); return; }
      if (code === "Enter" || code === "NumpadEnter") {
        e.preventDefault();
        const pick = parts[(state._partSel || 1) - 1] || parts[0];
        if (pick) { state.part = pick.key; state._focusFirst = true; await rerenderKeep(); }
        return;
      }
      if (code === "ArrowDown" || code === "ArrowRight") {
        e.preventDefault(); state._partSel = Math.min(parts.length, (state._partSel || 0) + 1); await rerenderKeep(); return;
      }
      if (code === "ArrowUp" || code === "ArrowLeft") {
        e.preventDefault(); state._partSel = Math.max(1, (state._partSel || 1) - 1); await rerenderKeep(); return;
      }
      return;
    }
    if ((code === "Escape" || (code === "Backspace" && isNum && !(el.value || "").length)) && parts.length > 1) {
      e.preventDefault();
      await goPartList();
      return;
    }
    if ((code === "Enter" || code === "NumpadEnter") && isNum) {
      e.preventDefault();
      el.dispatchEvent(new Event("change", { bubbles: true }));
      await moveNum(el, 1);
      return;
    }
    if (code === "NumpadAdd" && isNum) {
      e.preventDefault();
      el.dispatchEvent(new Event("change", { bubbles: true }));
      await moveNum(el, -1);
      return;
    }
    if (code === "NumpadSubtract" && isNum) {
      e.preventDefault();
      const v = el.value.trim();
      el.value = v.startsWith("-") ? v.slice(1) : (v === "" ? "-" : "-" + v);
      el.dispatchEvent(new Event("input", { bubbles: true }));
      return;
    }
    if (code === "NumpadMultiply" || code === "NumpadDivide") {
      const card = (el && el.closest && el.closest(".item-card")) || $("#app .item-card");
      if (!card) return;
      e.preventDefault();
      if (isNum) el.dispatchEvent(new Event("change", { bubbles: true }));
      await markItemAndNext(card, code === "NumpadMultiply" ? "OK" : "NG");
    }
  }

    function onInput(e) {
    const el = e.target;
    const rec = state.rec;
    if (el.id === "item-q") { state.q = el.value; clearTimeout(onInput._q); onInput._q = setTimeout(async () => { await rerenderKeep(); const q = $("#item-q"); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }, 250); return; }
    if (el.dataset.h) {
      state.hist[el.dataset.h] = el.value;
      if (el.type === "search") { clearTimeout(onInput._h); onInput._h = setTimeout(async () => { await render(); const q = $('[data-h="q"]'); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }, 300); }
      return;
    }
    if (el.dataset.act === "num") {
      const it = findItem(el.dataset.item);
      const v = el.value.replace(/[^\d.\-+]/g, "");
      if (v !== el.value) el.value = v;
      setVal(rec, it.sheet, el.dataset.addr, v, null, specsForAddr(rec, it, el.dataset.addr));
      const j = (getVal(rec, it.sheet, el.dataset.addr) || {}).judgment || "";
      el.classList.toggle("ok", j === "OK"); el.classList.toggle("ng", j === "NG");
      updateItemJudge(it);
      persistSoon();
      return;
    }
    if (el.dataset.act === "remark") {
      const it = findItem(el.dataset.item);
      if (!rec.remarks[it.sheet]) rec.remarks[it.sheet] = {};
      if (el.value) rec.remarks[it.sheet][it.remarkCell] = el.value; else delete rec.remarks[it.sheet][it.remarkCell];
      persistSoon(); return;
    }
    if (el.dataset.act === "sign") { rec.signs[el.dataset.k] = el.value; persistSoon(); return; }
    if (el.dataset.act === "rec-remark") { rec.remark = el.value; persistSoon(); return; }
  }

  async function onChange(e) {
    const el = e.target;
    const rec = state.rec;
    if (el.id === "board-date") { state.boardDate = el.value || today(); return render(); }
    if (el.id === "r-form") {
      const f = formById(el.value);
      $("#r-market-wrap").innerHTML = marketPicker(formMarkets(f), "domestic");
      return checkDup();
    }
    if (el.id === "r-date") return checkDup();
    if (el.id === "std-form") { state.stdFormId = el.value; return render(); }
    if (el.dataset.h) { state.hist[el.dataset.h] = el.value; return render(); }
    if (el.id === "round-time") { logChange(rec, "time|" + state.round, rec.times[state.round], el.value); rec.times[state.round] = el.value; return persist(); }
    if (el.dataset.act === "num") {
      logChange(rec, `v|${el.dataset.item}|${el.dataset.addr}`, el.dataset.before, el.value);
      el.dataset.before = el.value;
      const it = findItem(el.dataset.item);
      if (itemJudge(rec, it, state.round).j === "NG") toast("부적합(NG) — 부적합 관리에 올라갑니다");
      clearTimeout(saveTimer); return persist();
    }
    if (el.dataset.act === "remark") { logChange(rec, `r|${el.dataset.item}`, el.dataset.before, el.value); el.dataset.before = el.value; clearTimeout(saveTimer); return persist(); }
    if (el.dataset.act === "sign" || el.dataset.act === "rec-remark") { clearTimeout(saveTimer); return persist(); }
    if (el.dataset.iss) {
      const box = el.closest(".issue-b");
      await saveIssue(box.dataset.rid, box.dataset.key, { [el.dataset.iss]: el.value });
      if (el.dataset.iss === "recheck") return rerenderKeep();
      return;
    }
    if (el.dataset.act === "ng-photo") {
      const file = el.files && el.files[0];
      if (!file || !rec) return;
      const key = el.dataset.key;
      try {
        const m = await loadNgPhotos(rec.id);
        const list = (m[key] || []).slice();
        if (list.length >= MAX_NG_PHOTOS) return toast(`부적합 사진은 ${MAX_NG_PHOTOS}장까지입니다`);
        const blob = await compressImage(file);
        const id = await PatrolDB.savePhoto(blob, { localOnly: true });
        list.push(id); m[key] = list;
        await saveNgPhotos(rec.id);
        toast("부적합 사진을 넣었습니다");
        await refreshNgPhoto(key);
      } catch (err) { console.error(err); toast("사진을 넣지 못했습니다"); }
      return;
    }
    if (el.dataset.act === "photo" || el.dataset.act === "issue-photo") {
      const file = el.files && el.files[0];
      if (!file) return;
      try {
        const blob = await compressImage(file);
        const id = await PatrolDB.savePhoto(blob, {});
        if (el.dataset.act === "photo") {
          rec.photos = rec.photos || [];
          if (rec.photos.length >= MAX_PHOTOS) return toast("사진은 4장까지입니다");
          rec.photos.push(id); await persist();
        } else {
          const box = el.closest(".issue-b");
          const r = await PatrolDB.getRecord(box.dataset.rid);
          const is = (r.issues || {})[box.dataset.key] || {};
          const photos = (is.photos || []).concat(id).slice(0, MAX_PHOTOS);
          await saveIssue(box.dataset.rid, box.dataset.key, { photos });
        }
        toast("사진을 넣었습니다"); return rerenderKeep();
      } catch (err) { console.error(err); toast("사진을 넣지 못했습니다"); }
      return;
    }
    if (el.dataset.act === "restore") {
      const file = el.files && el.files[0];
      if (file) return doRestore(file);
    }
  }

  async function checkDup() {
    const date = $("#r-date").value, formId = $("#r-form").value;
    const dup = (await PatrolDB.listRecords()).filter((r) => r.formId === formId && r.date === date);
    $("#r-dup").innerHTML = dup.length ? `<div class="note">이 날짜에 이미 같은 차종 검사가 ${dup.length}건 있습니다: ${dup.map((r) => `<a href="#/inspect/${r.id}">${esc(r.inspector || "열기")}</a>`).join(", ")}</div>` : "";
  }

  async function copyPrev(from) {
    const rec = state.rec, form = formById(rec.formId), to = state.round;
    let n = 0;
    for (const it of itemsFor(form, rec)) {
      if (state.part && FormUtil.partKey(it) !== state.part) continue;
      for (const sf of it.subfields) {
        if (!sfVisible(rec, sf)) continue;
        const a = (sf.rounds && sf.rounds[from]) || [], b = (sf.rounds && sf.rounds[to]) || [];
        b.forEach((f, i) => {
          const src = a[i] && getVal(rec, it.sheet, a[i].addr);
          const cur = getVal(rec, it.sheet, f.addr);
          if (src && src.value !== "" && !(cur && cur.value !== "")) {
            const j = it.inputType === "okng" ? src.value : null;
            setVal(rec, it.sheet, f.addr, src.value, j, specsFor(rec, it, sf, f)); n++;
          }
        });
      }
    }
    if (!n) return toast("복사할 값이 없습니다 (빈 칸만 채웁니다)");
    logChange(rec, "copy", RLABEL[from], `${RLABEL[to]} ${n}칸`);
    await persist(); toast(`${RLABEL[from]} 값 ${n}칸을 복사했습니다`); return rerenderKeep();
  }

  async function doExport(id) {
    try {
      const rec = id ? await PatrolDB.getRecord(id) : state.rec;
      toast("엑셀 만드는 중…");
      const { blob, name } = await ExportEngine.exportRecord(rec, state.forms);
      ExportEngine.downloadBlob(blob, name);
      toast("엑셀을 저장했습니다");
    } catch (err) { console.error(err); toast("엑셀 저장 실패: " + (err.message || err)); }
  }

  function blobToDataUrl(blob) { return new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(blob); }); }
  async function doBackup() {
    const records = await PatrolDB.allRecords();
    const photos = [];
    for (const p of await PatrolDB.allPhotos()) if (p.blob) photos.push({ id: p.id, data: await blobToDataUrl(p.blob) });
    const ngPhotos = {};
    for (const r of records) { const m = await PatrolDB.getMeta("ngphotos:" + r.id, null); if (m && Object.keys(m).length) ngPhotos[r.id] = m; }
    const data = { app: "patrol", v: 2, exportedAt: new Date().toISOString(), records, photos, ngPhotos };
    ExportEngine.downloadBlob(new Blob([JSON.stringify(data)], { type: "application/json" }), `순회검사_백업_${today()}.json`);
    toast(`백업 저장: 기록 ${records.length}건, 사진 ${photos.length}장`);
  }
  async function doRestore(file) {
    try {
      const data = JSON.parse(await file.text());
      if (!data || data.app !== "patrol" || !Array.isArray(data.records)) throw new Error("순회검사 백업 파일이 아닙니다");
      let n = 0;
      for (const r of data.records) {
        if (!r || !r.id) continue;
        const local = await PatrolDB.getRecord(r.id);
        if (local && (local.updatedAt || "") >= (r.updatedAt || "")) continue;
        r.syncedAt = ""; await PatrolDB.putRecordRaw(r); n++;
      }
      let pn = 0;
      for (const p of data.photos || []) {
        if (await PatrolDB.getPhoto(p.id)) continue;
        const blob = await (await fetch(p.data)).blob();
        await PatrolDB.savePhoto(blob, { id: p.id }); pn++;
      }
      for (const [rid, m] of Object.entries(data.ngPhotos || {})) {
        if (!m || typeof m !== "object") continue;
        const cur = await PatrolDB.getMeta("ngphotos:" + rid, null);
        const merged = Object.assign({}, cur || {});
        for (const [k, ids] of Object.entries(m)) {
          if (!Array.isArray(ids)) continue;
          merged[k] = [...new Set(((merged[k] || []).concat(ids)))].slice(0, MAX_NG_PHOTOS);
        }
        await PatrolDB.setMeta("ngphotos:" + rid, merged);
        ngpCache[rid] = merged;
      }
      await loadStandards();
      Sync.schedule();
      toast(`복원: 기록 ${n}건, 사진 ${pn}장`);
      render();
    } catch (err) { toast("복원 실패: " + err.message); }
  }

  function photoViewerOpen() { return !!document.getElementById("photo-viewer"); }
  function closePhotoViewer() { const v = document.getElementById("photo-viewer"); if (v) v.remove(); }
  async function openPhotoViewer(id) {
    if (!id) return;
    closePhotoViewer();
    const p = await PatrolDB.getPhoto(id);
    const blob = p && p.blob;
    const v = document.createElement("div");
    v.id = "photo-viewer"; v.className = "photo-viewer no-print";
    v.innerHTML = `<button type="button" class="pv-close" data-act="photo-viewer-close" aria-label="닫기">×</button>
      ${blob ? `<img alt="부적합 사진">` : `<p class="pv-miss">사진을 찾을 수 없습니다</p>`}`;
    if (blob) v.querySelector("img").src = URL.createObjectURL(blob);
    v.addEventListener("click", (e) => { if (e.target === v || e.target.closest("[data-act=photo-viewer-close]")) closePhotoViewer(); });
    document.body.appendChild(v);
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const max = 1280;
        let w = img.width, h = img.height;
        if (w > max || h > max) { const s = max / Math.max(w, h); w = Math.round(w * s); h = Math.round(h * s); }
        const c = document.createElement("canvas"); c.width = w; c.height = h;
        c.getContext("2d").drawImage(img, 0, 0, w, h);
        c.toBlob((b) => { URL.revokeObjectURL(url); b ? resolve(b) : reject(new Error("blob")); }, "image/jpeg", 0.7);
      };
      img.onerror = reject; img.src = url;
    });
  }
  async function loadPhotos() {
    for (const img of $$("img[data-photo]")) {
      const id = img.dataset.photo;
      const p = await PatrolDB.getPhoto(id);
      let blob = p && p.blob;
      if (!blob) { img.alt = "불러오는 중"; blob = await Sync.fetchPhoto(id); }
      if (blob) img.src = URL.createObjectURL(blob); else img.alt = "사진 없음";
    }
  }

  /* ---------- password gate (web mode) ---------- */
  function gate(msg) {
    return new Promise((resolve) => {
      $("#app").innerHTML = `<div class="gate"><form class="gate-card" id="gate">
        <div class="logo big">검</div><h1>순회검사</h1>
        <p class="muted">비밀번호를 넣어야 양식이 열립니다.</p>
        <input type="password" id="gate-pw" autocomplete="current-password" placeholder="비밀번호" required>
        <label class="chk"><input type="checkbox" id="gate-remember" checked> 이 기기에서 기억</label>
        <button class="btn wide" type="submit">열기</button>
        <p class="gate-msg" id="gate-msg">${esc(msg || "")}</p></form></div>`;
      const pw = $("#gate-pw"); pw.focus();
      $("#gate").onsubmit = async (ev) => {
        ev.preventDefault();
        $("#gate-msg").textContent = "확인 중…";
        try { await DataSource.unlock(pw.value, $("#gate-remember").checked); resolve(); }
        catch (err) { $("#gate-msg").textContent = err.code === "wrong_password" ? "비밀번호가 맞지 않습니다" : "열 수 없습니다: " + err.message; pw.select(); }
      };
    });
  }

  /* ---------- layout-only print (print compare) ---------- */
  async function bootPrintParam(params) {
    const b = (params.get("print") || "").toUpperCase();
    state.building = b;
    const pack = state.layouts[b] || {};
    const sheetParam = params.get("sheet");
    const sheets = sheetParam ? [sheetParam] : Object.keys(pack);
    let rec;
    if (params.get("record")) rec = await PatrolDB.getRecord(params.get("record"));
    if (!rec) { rec = PatrolDB.newRecord({ building: b, date: today() }); rec.layoutOnly = params.get("layout") === "1"; }
    const out = PrintEngine.renderRecord(rec, state.forms, state.layouts, rec.formId ? PrintEngine.sheetsForRecord(formById(rec.formId), rec) : sheets);
    $("#app").innerHTML = `<div class="print-preview-wrap"><div class="print-root">${out.html}</div></div>`;
    document.documentElement.dataset.view = "print";
    document.title = "순회검사 인쇄 " + bName(b);
  }

  /* ---------- boot ---------- */
  async function boot() {
    applyGlove();
    try {
      const probe = await DataSource.probe();
      if (probe.mode === "locked") {
        const saved = DataSource.rememberedPassword();
        let ok = false;
        if (saved) { try { await DataSource.unlock(saved, true); ok = true; } catch (e) { DataSource.forget(); } }
        if (!ok) await gate(saved ? "저장된 비밀번호가 바뀌었습니다. 다시 넣어 주세요." : "");
      }
      state.forms = DataSource.forms; state.layouts = DataSource.layouts;
      indexItems();
      const params = new URLSearchParams(location.search);
      if (/^[AB]$/i.test(params.get("print") || "")) {
        if (params.get("record")) await PatrolDB.open();
        await bootPrintParam(params);
        document.documentElement.dataset.printReady = "1";
        return;
      }
      await PatrolDB.open();
      await migrateV11();
      await loadStandards();
      const app = $("#app");
      app.addEventListener("click", onClick);
      app.addEventListener("input", onInput);
      app.addEventListener("change", onChange);
      document.addEventListener("keydown", onKeyDown);
      app.addEventListener("focusin", (e) => { if (e.target && e.target.classList && e.target.classList.contains("num")) focusInput(e.target); });
      window.addEventListener("hashchange", () => { state.openIssue = state.openIssue; render(); });
      Sync.onChange((s) => {
        state.sync = s;
        const pill = $(".topbar .sync-pill");
        if (pill) { const l = syncLabel(); pill.textContent = l.t; pill.className = "sync-pill " + l.c; }
      });
      Sync.onPulled(async () => {
        await loadStandards();
        if (state.rec) {
          const fresh = await PatrolDB.getRecord(state.rec.id);
          const editing = document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName);
          if (fresh && fresh.updatedAt > state.rec.updatedAt && !editing) {
            const pend = diffPaths(state.recSnap ? state.recSnap.obj : fresh, state.rec, [], []).filter((p) => p.length && !SKIP.has(p[0]));
            if (pend.length) await persist(state.rec, { quiet: true }); else { state.rec = fresh; snap(fresh); }
            rerenderKeep();
          }
        } else if (!(document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName))) render();
      });
      await render();
      document.documentElement.dataset.printReady = "1";
      Sync.start();
    } catch (err) {
      console.error(err);
      $("#app").innerHTML = `<div class="wrap"><div class="card"><h2>양식 데이터를 불러오지 못했습니다</h2>
        <p>PC에서는 폴더 안의 <strong>순회검사앱.exe</strong>를 실행해 주세요.</p><pre style="white-space:pre-wrap;font-size:12px">${esc(String(err))}</pre></div></div>`;
    }
    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => {
        reg.update().catch(() => {});
        document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
      }).catch(() => {});
      if (navigator.serviceWorker.controller) {
        navigator.serviceWorker.addEventListener("controllerchange", () => {
          if (onKeyDown._reloading) return;
          onKeyDown._reloading = true;
          location.reload();
        });
      }
    }
  }

  document.addEventListener("DOMContentLoaded", boot);
  window.__patrol = { state, render, recStats, effJudgment };
})();
