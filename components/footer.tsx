export default function Footer(){
    return (
    <div className="bg-black w-full">
        <section className="flex min-w-full text-white justify-around m-5">
            <div>
                {/* <img></img> */}
                <p>O jeito mais inteligente de aprender placas de trânsito.</p>
            </div>
            <table>
                <ul>
                    <li>Produto</li>
                    <li>Funcionalidades</li>
                    <li>Preços</li>
                    <li>FAQ</li>
                </ul>
            </table>
            <table>
                <ul>
                    <li>Empresa</li>
                    <li>Sobre nós</li>
                    <li>Parcerias</li>
                    <li>Contato</li>
                </ul>
            </table>
            <table>
                <ul>
                    <li>Legal</li>
                    <li>Privacidade</li>
                    <li>Termos de uso</li>
                </ul>
            </table>
        </section>
        <p>© 2026 Partida. Todos os direitos reservados.</p>
    </div>
    )
}
