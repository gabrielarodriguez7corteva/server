
import express from 'express'
import fetch from 'node-fetch'
import dotenv from 'dotenv'

dotenv.config()
const app = express()
const PORT = process.env.PORT || 8080
const GOOGLE_MAPS_KEY = process.env.GOOGLE_MAPS_KEY
const HERE_API_KEY = process.env.HERE_API_KEY

app.get('/health', (req, res) => res.json({ ok: true }))

app.get('/roads/nearest', async (req, res) => {
  try {
    const { points } = req.query
    const url = `https://roads.googleapis.com/v1/nearestRoads?points=${encodeURIComponent(points)}&key=${GOOGLE_MAPS_KEY}`
    const r = await fetch(url)
    const t = await r.text()
    res.status(r.status).send(t)
  } catch (e) { res.status(500).json({ error: e+'' }) }
})

app.get('/roads/speedLimits', async (req, res) => {
  try {
    const { placeId, units='MPH' } = req.query
    const url = `https://roads.googleapis.com/v1/speedLimits?placeId=${encodeURIComponent(placeId)}&units=${units}&key=${GOOGLE_MAPS_KEY}`
    const r = await fetch(url)
    const t = await r.text()
    res.status(r.status).send(t)
  } catch (e) { res.status(500).json({ error: e+'' }) }
})

app.get('/here/attributes', async (req, res) => {
  try {
    const { lat, lng } = req.query
    const url = `https://smap.hereapi.com/v8/maps/attributes?layers=SPEED_LIMITS_FC2,SPEED_LIMITS_FC3,SPEED_LIMITS_FC4&in=pt:${lat},${lng}&apiKey=${HERE_API_KEY}`
    const r = await fetch(url)
    const t = await r.text()
    res.status(r.status).send(t)
  } catch (e) { res.status(500).json({ error: e+'' }) }
})

app.listen(PORT, () => console.log(`Proxy listening on ${PORT}`))
