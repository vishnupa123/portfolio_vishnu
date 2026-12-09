const AuroraBackdrop = () => (
  <div className="aurora-wash" aria-hidden="true">
    <div
      className="aurora-blob animate-aurora left-[-8%] top-[-6%] h-[26rem] w-[26rem] bg-aurora-violet/30"
      style={{ animationDelay: '0s' }}
    />
    <div
      className="aurora-blob animate-aurora right-[-6%] top-[18%] h-[22rem] w-[22rem] bg-aurora-sky/30"
      style={{ animationDelay: '-5s' }}
    />
    <div
      className="aurora-blob animate-aurora bottom-[-10%] left-[30%] h-[28rem] w-[28rem] bg-aurora-pink/25"
      style={{ animationDelay: '-9s' }}
    />
  </div>
);

export default AuroraBackdrop;
