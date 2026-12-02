'use client'
import { useState } from 'react'
import useSWR from 'swr'
import { useParams } from 'next/navigation'
import { Joke } from '@/models/interfaces'

function fetcher(url: string) {
  return fetch(url)
    .then(res => {
      if (!res.ok) {
        throw new Error("erro ao buscar dados")
      }
      return res.json()
    }
    )
}


export default function page() {

  const { id } = useParams()

  //
  // estados
  const [visivel, setVisivel] = useState(false)

  //
  // Obter dados

  const url = 'https://jokes.pw.deisi.ulusofona.pt/api/jokes/' + id
  const { data: joke, error, isLoading } = useSWR<Joke>(url, fetcher)



  // Renderizacao

  if (error) return <p>erro {error.message}</p>
  if (isLoading) return <p>esta a carregar</p>
  if (!joke) return <p>sem dados</p>

  return (
    <div
      className="bg-yellow-500 min-h-[70vh] rounded-xl p-2 m-2 flex flex-col items-center justify-center"
      onClick={() => setVisivel(!visivel)}
    >
      <p className="font-bold">{joke.setup}</p>
      {visivel && <p>{joke.punchline}</p>}
    </div>
  )
}
