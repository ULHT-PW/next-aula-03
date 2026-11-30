// app/amigos/page.tsx

'use client'

import { Amigo } from '@/models/interfaces';
import Link from 'next/link';
import { useState } from 'react';

import useSWR, { mutate } from 'swr';

const fetcher = (url: string) => fetch(url).then(res => {
    if (!res.ok) throw new Error(`Error ${res.status}`)
    return res.json()
})

export default function Amigos() {

    // Gestão de Estados
    const [nomeAmigo, setNomeAmigo] = useState("")
    const [idadeAmigo, setIdadeAmigo] = useState("")

    // Obter dados
    const url = "/api/amigos/"
    const { data: amigos, error, isLoading } = useSWR<Amigo[]>(url, fetcher)


    // Renderização de componentes
    if (isLoading) return <p>Carregando...</p>;
    if (error) return <p>Erro ao carregar os amigos. {error.message}</p>;
    if (!amigos) return <div>Não há dados</div>

    return (
        <section className="bg-blue-300 p-2 mt-6 rounded-xl">
            <h2>Lista de Amigos. Explore seus detalhes</h2>

            <div>
                {amigos.map(amigo => (
                    <Link
                        className="hover:font-bold"
                        href={`/amigos/${amigo.id}/`}
                        key={amigo.id}>
                        <div
                            className="bg-white hover:bg-gray-200 hover:cursor-pointer p-2 mt-6 rounded-xl"
                        >
                            {amigo.nome}
                        </div>
                    </Link>
                ))}
            </div>


            <h2 className="mt-10">Novo amigo</h2>
            <form
                onSubmit={async (e) => {
                    e.preventDefault()

                    const novoAmigo = { nome: nomeAmigo, idade: Number(idadeAmigo) }
                    const res = await fetch("/api/amigos/", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(novoAmigo),
                    })

                    if (res.ok) {
                        // opcional: atualizar SWR cache
                        mutate("/api/amigos/")
                        setNomeAmigo("")
                        setIdadeAmigo("")
                    }
                }}
            >

                <input
                    type="text"
                    className="bg-white p-2 rounded-xl"
                    value={nomeAmigo}
                    onChange={(e) => setNomeAmigo(e.target.value)}
                    placeholder="Nome"
                    required
                />

                <input
                    type="number"
                    className="bg-white p-2 mx-4 rounded-xl"
                    value={idadeAmigo}
                    onChange={(e) => setIdadeAmigo(e.target.value)}
                    placeholder="Idade"
                    required
                />

                <button
                    className="bg-blue-500 text-white p-2 my-2 rounded-xl"
                    type="submit"
                >
                    Adicionar
                </button>
            </form>

        </section>
    )
}





