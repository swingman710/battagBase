export default function BrandHeader({page}:{page:string}){
 return <div className="quality-command-brand"><div className="header-bei-seal"><img src="/brand/battaglia-electric.png" alt="BEI Quality Control and Compliance seal"/></div><div className="command-wordmark"><span className="command-eyebrow">BATTAGLIA ELECTRIC INCORPORATED</span><strong>QA/QC <span>COMMAND CENTER</span></strong><span className="command-baseline"><i/><b>{page}</b><span>FIELD · PROJECT · QUALITY</span></span></div></div>;
}
