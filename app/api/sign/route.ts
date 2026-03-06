import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { nom, prenom, email, programme } = body

    // Validation
    if (!nom || !prenom || !email || !programme) {
      return NextResponse.json(
        { error: 'Tous les champs sont requis' },
        { status: 400 }
      )
    }

    // Vérifier si l'email est déjà enregistré
    const { data: existing } = await supabase
      .from('signatures')
      .select('id')
      .eq('email', email.toLowerCase())
      .single()

    if (existing) {
      return NextResponse.json(
        { error: 'Cet email a déjà signé' },
        { status: 400 }
      )
    }

    // Insérer la signature
    const { data, error } = await supabase
      .from('signatures')
      .insert([
        {
          nom,
          prenom,
          email: email.toLowerCase(),
          programme,
          created_at: new Date().toISOString()
        }
      ])
      .select()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Erreur lors de l\'enregistrement' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
