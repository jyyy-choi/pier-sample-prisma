const express = require('express')
// 생성된 Prisma 클라이언트를 불러오는 것으로 postinstall 이 제대로 돌았는지 확인한다.
const { Prisma } = require('@prisma/client')

const app = express()
const port = process.env.PORT || 3000

app.get('/', (_req, res) => {
  res.type('html').send(`<!doctype html><meta charset="utf-8"><title>pier sample · prisma</title>
<main style="font-family:system-ui;margin:3rem auto;max-width:34rem;line-height:1.7">
<h1>pier sample · Prisma postinstall</h1>
<p>Prisma 클라이언트 ${Prisma.prismaVersion.client} 가 빌드 때 생성되었습니다.</p>
<p>DB 에는 접속하지 않습니다. <a href="/healthz">/healthz</a></p></main>`)
})
app.get('/healthz', (_req, res) => res.json({ ok: true, prisma: Prisma.prismaVersion.client }))

app.listen(port, '0.0.0.0', () => console.log(`listening on ${port}`))
