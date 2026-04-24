import { FileSearch } from 'lucide-react';



export default function Features(){
    return(
    <section>
        <div className="bg-gradient-to-b from-[#ededed] to-[#7B9FD8] w-full min-h-screen">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">   
                        <FileSearch />
                        <span>O problema que você enfrenta</span>
            </div>
        </div>
    </section>
    ) 
}