
'use client'

import useSWR from 'swr';
import { Amigo } from '@/models/interfaces'
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {useRouter} from 'next/navigation';

const fetcher = (url: string) => fetch(url).then(res => {
    if (!res.ok) throw new Error(`Error ${res.status}`)
    return res.json()
})

export default function UserPage() {

    // Constantes
    const router = useRouter()

    //
    // A. Fetch de dados
    const { id } = useParams<{ id: string }>()
    const { data, error, isLoading } = useSWR<Amigo>(`/api/amigos/${id}/`, fetcher);

    
    //
    // B. Handlers
    const handleDelete = async () => {
        const confirmDelete = confirm("Tens a certeza que queres apagar?");
        if (!confirmDelete) return;

        const res = await fetch(`/api/amigos/${id}/`, {
            method: "DELETE",
        });

        if (!res.ok) {
            alert("Erro ao apagar");
            return;
        }
      
        router.push("/amigos")
    };


    // 
    // B. Renderização de componentes
    if (error) return <p>Erro ao carregar</p>;
    if (isLoading) return <p>Carregando...</p>
    if (!data) return <p>Sem utilizadores</p>

    return <section className="bg-blue-300 p-2 pb-4 mt-6 rounded-xl">

        <h2>{data.nome}</h2>
        <p>{data.nome} tem {data.idade} anos</p>

        <Link
            href="/amigos"
            className="px-2 py-1 text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 cursor:pointer rounded"
        >
            Voltar
        </Link>

        <button
            onClick={handleDelete}
            className="px-2 py-1 mx-3 text-red-500 border-1 border-red-300 bg-white active:bg-blue-700 cursor:pointer rounded"
        >
            Apagar
        </button>
        
    </section>
}




