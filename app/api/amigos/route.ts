

// let amigos = [
//   { id: 1, nome: "Ana", idade: 18 },
//   { id: 2, nome: "Bruno", idade: 20 },
// ];


const url = "https://amigos2.pythonanywhere.com/amigos/"
    
export async function GET() { 
    const res = await fetch(url)
    const amigos = await res.json()
    return Response.json(amigos, { status: 200 })
}


export async function POST(request: Request) {
  const data = await request.json()

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })

  const amigo = await res.json()
  return Response.json(amigo)
}









