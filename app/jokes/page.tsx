'use client'

import { Joke } from '@/models/interfaces'
import useSWR from 'swr'
import { useState, useEffect } from 'react'
import Link from 'next/link'


//
// Funçao auxiliar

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

export default function JokesPage() {

  // 
  // Estados

  const [type, setType] = useState('programming')
  const [filteredJokes, setFilteredJokes] = useState<Joke[]>([])


  //
  // Obter dados

  const url = 'https://jokes.pw.deisi.ulusofona.pt/api/jokes'

  const { data: jokes, error, isLoading } = useSWR<Joke[]>(url, fetcher)

  // 
  // Efeitos

  useEffect(() => {
    if (!jokes) return
    setFilteredJokes(jokes?.filter(joke => joke.type === type))
  }, [jokes, type])

  // 
  // Renderizacao

  if (error) return <p>erro {error.message}</p>
  if (isLoading) return <p>esta a carregar</p>
  if (!filteredJokes) return <p>sem dados</p>

  return (
    <div>
      <h2>{type} jokes</h2>

      <button
        className="m-2 py-2 px-4 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 rounded-2xl"
        onClick={() => setType("programming")}
      >
        Programming Jokes
      </button>

      <button
        className="m-2 py-2 px-4 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 rounded-2xl"
        onClick={() => setType("dad")}
      >
        Dad Jokes
      </button>

      {filteredJokes.map(joke => (
        <Link href={`jokes/${joke.id}`}>
          <article className="m-2 p-2 bg-yellow-500 rounded-xl">
            <p>{joke.setup}</p>
          </article>
        </Link>
      ))}
    </div>
  )
}
