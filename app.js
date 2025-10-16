/ React + Tailwind single-file frontend component for TGNN demo


return (
<div className="min-h-screen bg-slate-50 p-6">
<header className="max-w-6xl mx-auto mb-6">
<h1 className="text-3xl font-extrabold text-slate-900">TGNN — Social Influence Prediction</h1>
<p className="mt-2 text-slate-600">Frontend demo (React + Tailwind) + backend integration (FastAPI).</p>
</header>


<main className="max-w-6xl mx-auto grid grid-cols-12 gap-6">
<section className="col-span-4">
<div className="bg-white p-4 rounded shadow">
<label className="block text-sm font-medium text-slate-700 mb-2">Upload CSV (source,target,timestamp,type)</label>
<input id="tg-file-input" type="file" accept=".csv" onChange={onFileChange} className="mb-3" />
<div className="text-sm text-slate-600">Selected: {fileName || "(none)"}</div>
<hr className="my-4" />
<div className="mb-3">
<label className="block text-xs text-slate-600">Embedding dimension: {embeddingDim}</label>
<input type="range" min="32" max="512" step="32" value={embeddingDim} onChange={(e)=>setEmbeddingDim(Number(e.target.value))} className="w-full" />
</div>
<div className="mb-3">
<label className="block text-xs text-slate-600">Temporal window (hours): {timeWindow}</label>
<input type="range" min="1" max="72" step="1" value={timeWindow} onChange={(e)=>setTimeWindow(Number(e.target.value))} className="w-full" />
</div>
<div className="flex gap-3">
<button onClick={startTraining} className="px-3 py-2 bg-blue-600 text-white rounded" disabled={isTraining}> {isTraining ? `Training ${progress}%` : "Start Training"}</button>
<button onClick={()=>{setNodes([]); setLinks([]); setFileName(null);}} className="px-3 py-2 border rounded">Reset</button>
</div>
<div className="mt-3 text-xs text-slate-500">Progress: {progress}%</div>
</div>


<div className="bg-white p-4 rounded shadow mt-4">
<h3 className="font-semibold">Metrics</h3>
<ul className="mt-2 text-sm text-slate-700">
<li>Accuracy: {metrics.accuracy}</li>
<li>F1: {metrics.f1}</li>
<li>AUC: {metrics.auc}</li>
<li>MAP: {metrics.map}</li>
</ul>
</div>
</section>


<section className="col-span-8">
<div className="bg-white p-4 rounded shadow h-[600px]">
<ForceGraph2D
ref={fgRef}
graphData={{ nodes, links }}
nodeLabel={(n) => n.id}
nodeAutoColorBy={(n) => getNodeColor(n)}
nodeCanvasObject={(node, ctx, globalScale) => {
const label = node.id;
const fontSize = 12 / globalScale;
ctx.fillStyle = getNodeColor(node);
ctx.beginPath(); ctx.arc(node.x, node.y, 6, 0, 2 * Math.PI, false); ctx.fill();
ctx.font = `${fontSize}px Sans-Serif`;
ctx.fillStyle = '#111827'; ctx.fillText(label, node.x + 8, node.y + 4);
}}
linkDirectionalArrowLength={3.5}
linkDirectionalArrowRelPos={1}
/>
</div>
</section>
</main>
</div>
);
}