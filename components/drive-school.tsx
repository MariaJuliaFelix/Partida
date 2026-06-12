export default function DriveSchools() {
    return(
        <section className="bg-white w-full py-16 px-4">
            <div className="bg-gradient-to-br from-[#5E7AC4] to-[#86A3D8] rounded-3xl my-16 mx-28 p-16">
                <div className="flex flex-col lg:flex-row gap-6 justify-center items-center mt-12">
                    <div className="">

                    </div>
            
                    <div className="lg:w-[520px]">
                        <div className="relative h-full">
                            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 shadow-2xl flex flex-col justify-between">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex-1 flex flex-col items-center justify-center bg-white/10 backdrop-blur-sm shadow-md shadow-black/5 rounded-2xl p-5">
                                        <span className="text-white font-bold text-lg">156</span>
                                        <p className="text-white/80 text-sm">150+ Alunos</p>
                                    </div>
                                    <div className="flex-1 flex flex-col items-center justify-center bg-white/10 backdrop-blur-sm shadow-md shadow-black/5 rounded-2xl p-5">
                                        <span className="text-white font-bold text-lg">92%</span>
                                        <p className="text-white/80 text-sm">95% Aprovação</p>
                                    </div>
                                    <div className="flex-1 flex flex-col items-center justify-center bg-white/10 backdrop-blur-sm shadow-md shadow-black/5 rounded-2xl p-5">
                                        <span className="text-white font-bold text-lg">92%</span>
                                        <p className="text-white/80 text-sm">Top Rated</p>
                                    </div>
                                    <div className="flex-1 flex flex-col items-center justify-center bg-white/10 backdrop-blur-sm shadow-md shadow-black/5 rounded-2xl p-5">
                                        <span className="text-white font-bold text-lg">92%</span>
                                        <p className="text-white/80 text-sm">Crescimento</p>
                                    </div>
                                </div>
                                <div className="justify-center bg-white/10 backdrop-blur-sm shadow-md shadow-black/5 rounded-2xl p-5 mt-4">
                                    <p className="text-white font-semibold text-lg">Progresso da Turma</p>
                                    <div className="flex flex-col my-4 gap-2">
                                        <div>
                                            <div className="flex justify-between">
                                                <p className="text-white">Regulamentação</p>
                                                <p className="text-[#FFB84D]">85%</p>
                                            </div>
                                            <div className="w-full bg-white/30 rounded-full h-2 mb-2">
                                                <div className="bg-gradient-to-r from-[#FFB84D] to-[#FF8C42] h-2 rounded-full" style={{width: '85%'}}></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between">
                                                <p className="text-white">Advertência</p>
                                                <p className="text-[#FFB84D]">92%</p>
                                            </div>
                                            <div className="w-full bg-white/30 rounded-full h-2 mb-2">
                                                <div className="bg-gradient-to-r from-[#FFB84D] to-[#FF8C42] h-2 rounded-full" style={{width: '92%'}}></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between">
                                                <p className="text-white">Indicação</p>
                                                <p className="text-[#FFB84D]">78%</p>
                                            </div>
                                            <div className="w-full bg-white/30 rounded-full h-2 mb-2">
                                                <div className="bg-gradient-to-r from-[#FFB84D] to-[#FF8C42] h-2 rounded-full" style={{width: '78%'}}></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}