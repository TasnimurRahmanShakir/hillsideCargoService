 const ContactLabel = ({ icon, text }) => (
  <div className="inline-flex items-center gap-2 bg-[#132549] px-3 py-1.5 shadow-sm rounded-sm mb-1 border border-[#24427a]/60">
    <span className="text-orange-400 text-sm">{icon}</span>
    <span className="font-bold text-slate-100 text-xs uppercase">{text}</span>
  </div>
);

export default ContactLabel;