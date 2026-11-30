export async function GET() {
  const response = await fetch('https://jokes.pw.deisi.ulusofona.pt/api/jokes/')

  if (!response.ok) {
    console.error(`Erro ao obter piadas: HTTP ${response.status}`)
    return Response.json({ error: 'Erro ao obter piadas' }, { status: 502 })
  }

  return Response.json(await response.json())
}
