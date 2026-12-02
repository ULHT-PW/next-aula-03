'use client'

import { dataFocusVisibleClasses } from '@heroui/theme';
import { ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from 'react';
import useSWR from 'swr'
import {JokeInterface} from '@/models/interfaces'


const fetcher = (url: string) =>{
  return fetch(url).then((res) => {
    if (!res.ok) throw new Error('Erro ao obter dados');
    return res.json();
  });
}

export default function JokesPage() {
    // Estados e variaveis
    
    // Obter de dados (fetch)
    const url= 'https://jokes.pw.deisi.ulusofona.pt/api/jokes/'
    const {data: jokes, error, isLoading} = useSWR<JokeInterface[]>(url, fetcher)

    // Renderização
    if(error) return <p>Erro!</p>
    if(isLoading) return <p>A carregar... espere..</p>
    if(!jokes) return <p>Não há dados</p>

    return(
        <>
            <h2>Jokes</h2>
            {jokes.map((joke) => (
                <article>{joke.setup}</article>
            ))}
        </>
    )
}