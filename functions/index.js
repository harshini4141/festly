import functions from 'firebase-functions'
import express from 'express'
import cors from 'cors'
import admin from 'firebase-admin'

// Initialize Firebase Admin SDK
admin.initializeApp()
const db = admin.firestore()

const app = express()
app.use(cors({ origin: true }))
app.use(express.json())

// Helpers
const toDoc = (snap) => ({ id: snap.id, ...snap.data() })

// POST /vendors -> Add vendor
app.post('/vendors', async (req, res) => {
  try {
    const { name, serviceType, location, contact } = req.body || {}
    if (!name || !serviceType || !location) return res.status(400).json({ message: 'Missing required fields' })
    const doc = {
      name: String(name),
      serviceType: String(serviceType),
      location: String(location),
      contact: contact || {},
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    }
    const ref = await db.collection('vendors').add(doc)
    const saved = await ref.get()
    res.status(201).json(toDoc(saved))
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Failed to add vendor' })
  }
})

// GET /vendors -> Get all vendors
app.get('/vendors', async (_req, res) => {
  try {
    const snap = await db.collection('vendors').orderBy('createdAt', 'desc').get()
    res.json(snap.docs.map(toDoc))
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Failed to fetch vendors' })
  }
})

// POST /orders -> Add customer order
app.post('/orders', async (req, res) => {
  try {
    const { name, eventType, location, date } = req.body || {}
    if (!name || !eventType || !location || !date) return res.status(400).json({ message: 'Missing required fields' })
    const doc = {
      name: String(name),
      eventType: String(eventType),
      location: String(location),
      date: String(date),
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    }
    const ref = await db.collection('orders').add(doc)
    const saved = await ref.get()
    res.status(201).json(toDoc(saved))
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Failed to add order' })
  }
})

// GET /vendors/match?location=xyz&serviceType=abc -> Return matched vendors
app.get('/vendors/match', async (req, res) => {
  try {
    const { location = '', serviceType = '' } = req.query
    // Basic approach: get recent vendors then filter in-memory for contains match (case-insensitive)
    const snap = await db.collection('vendors').orderBy('createdAt', 'desc').limit(200).get()
    const vendors = snap.docs.map(toDoc)
    const loc = String(location).toLowerCase().trim()
    const svc = String(serviceType).toLowerCase().trim()
    const matched = vendors.filter(v => {
      const vLoc = (v.location || '').toLowerCase()
      const vSvc = (v.serviceType || '').toLowerCase()
      const byLoc = loc ? vLoc.includes(loc) : false
      const bySvc = svc ? vSvc.includes(svc) : false
      // match by service OR location; if neither provided, return all
      if (!loc && !svc) return true
      return byLoc || bySvc
    })
    res.json(matched)
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: 'Failed to match vendors' })
  }
})

export const api = functions.https.onRequest(app)
