
//
// GET UM
//
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  
  const { id } = await params;

  const url = `https://jokes.pw.deisi.ulusofona.pt/api/jokes/${id}`

  const res = await fetch(url)
  const data = await res.json()
  return Response.json(data, { status: 200 })
}



//
// DELETE
//
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  
  const url = `https://amigos2.pythonanywhere.com/api/amigos/${id}`
  const deleteResponse = await fetch(url, {
    method: "DELETE",
  })

  if (!deleteResponse.ok) {
    return Response.json(
      { error: "Erro ao apagar" },
      { status: 500 }
    )
  }
  return Response.json(
    { message: "Apagado com sucesso" },
    { status: 200 }
  );
}
