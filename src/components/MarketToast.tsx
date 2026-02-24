import { toast } from "sonner";
import { TrendingDown, Zap } from "lucide-react";

export const notifyPriceDrop = (propertyTitle: string, dropAmount: string) => {
    toast.custom((t) => (
        <div className="glass p-5 rounded-[2rem] border-1 border-white/20 shadow-2xl flex items-center gap-4 min-w-[350px]">
            <div className="p-3 bg-[#34d399] text-[#05070a] rounded-2xl">
                <TrendingDown size={24} strokeWidth={2.5} />
            </div>
            <div className="flex-1">
                <p className="text-tiny font-black uppercase tracking-widest text-[#34d399]">Oportunidade Detectada</p>
                <h4 className="font-bold text-default-900 line-clamp-1">{propertyTitle}</h4>
                <p className="text-small text-default-500 font-medium">Baixou {dropAmount} agora mesmo!</p>
            </div>
            <div className="p-2 bg-default-100 rounded-full">
                <Zap size={18} className="text-[#0ea5e9]" />
            </div>
        </div>
    ));
};
