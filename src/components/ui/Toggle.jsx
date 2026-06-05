export default function Toggle({ on, onChange, accent }) {
  return (
    <div
      onClick={onChange}
      style={{ width:46, height:26, borderRadius:13, background:on ? accent : "#2E3D58", position:"relative", cursor:"pointer", transition:"background 0.25s", flexShrink:0 }}
    >
      <div style={{ width:20, height:20, borderRadius:"50%", background:"#FFF", position:"absolute", top:3, left:on ? 23 : 3, transition:"left 0.25s", boxShadow:"0 2px 6px rgba(0,0,0,0.3)" }}/>
    </div>
  );
}
