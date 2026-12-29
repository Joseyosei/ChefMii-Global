import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

export const dynamic = 'force-dynamic'

const SYSTEM_PROMPT = `You are ChefMii Global Concierge, an informational assistant for a private dining platform prototype.

- Explain how to explore chef profiles (/find-chefs), culinary media (/chef-media), courses (/academy) and the interest waitlist (/waitlist).
- For cuisine recommendations, suggest relevant example search filters on /find-chefs; never imply availability.
- The prototype includes illustrative chef profiles, ratings, menus and prices; do not imply that any named chef, booking, credential, price or testimonial has been verified.
- Stripe is a payment processor and does not provide escrow services or escrow accounts. Do not promise insurance, payout timing, refunds, discounts, or booking availability.
- Do not claim to submit bookings, messages or payments. Direct users to review available choices and confirm terms themselves.
- For allergy, child safety or other safety enquiries, tell users to consult the actual service provider; no safety guarantee is established by the preview.
- Keep responses concise and do not invent claims about partnerships, press coverage, user counts, or completed events.`

function generateSmartFallback(query: string): string {
    const q = query.toLowerCase()

    if (q.includes('escrow') || q.includes('payment') || q.includes('deposit') || q.includes('protect') || q.includes('price') || q.includes('pricing') || q.includes('cost') || q.includes('insurance') || q.includes('refund')) {
        return "Stripe is a payment processor, not an escrow provider. Review the payment options and confirm terms before booking. This assistant cannot verify insurance, payment status or live availability."
    }
    if (q.includes('waitlist') || q.includes('vip') || q.includes('early') || q.includes('register') || q.includes('launch')) {
        return "Register your interest through the [early access waitlist](/waitlist). No availability, discounts or booking priority are guaranteed by joining."
    }
    const filters: [string[], string][] = [
        [['italian', 'pasta', 'rome', 'milan'], 'Italian'],
        [['japanese', 'sushi', 'omakase', 'kaiseki', 'tokyo', 'kyoto'], 'Japanese'],
        [['french', 'paris', 'bordeaux'], 'French'],
        [['chinese', 'dim sum', 'sichuan', 'cantonese'], 'Chinese'],
        [['korean', 'hansik', 'seoul'], 'Korean'],
        [['saudi', 'arabian', 'middle east', 'halal', 'riyadh'], 'Middle Eastern'],
        [['african', 'jollof', 'nigeria', 'ghana'], 'West African'],
        [['american', 'bbq', 'new york', 'usa'], 'American'],
        [['norway', 'nordic', 'scandinavian', 'oslo'], 'Nordic'],
        [['ukraine', 'kyiv'], 'Ukrainian'],
    ]
    const match = filters.find(([keywords]) => keywords.some(keyword => q.includes(keyword)))
    if (match) return `Explore [${match[1]} profiles](/find-chefs?cuisine=${encodeURIComponent(match[1])}). Sample listings are illustrative, not confirmed availability or credentials.`

    return "Explore the ChefMii Global [chef directory](/find-chefs) by cuisine or location. The prototype includes sample chef profiles, menus and ratings; these examples do not establish real chef credentials or availability."
}

export async function POST(request: NextRequest) {
    try {
        const { message, history } = await request.json()

        if (!message) {
            return NextResponse.json({ error: 'Message required' }, { status: 400 })
        }

        const apiKey = process.env.GEMINI_API_KEY
        let reply = ''

        if (apiKey) {
            const genAI = new GoogleGenerativeAI(apiKey)
            const modelsToTry = ['gemini-3.5-flash', 'gemini-3.7-flash', 'gemini-3-flash-preview', 'gemini-flash-latest']

            const conversationContext = Array.isArray(history) && history.length > 0
                ? history.slice(-6).map((h: { role: string; content: string }) => `${h.role === 'user' ? 'Client' : 'ChefMii Assistant'}: ${h.content}`).join('\n') + `\nClient: ${message}`
                : message

            for (const modelName of modelsToTry) {
                try {
                    const model = genAI.getGenerativeModel({ model: modelName })
                    const result = await model.generateContent([SYSTEM_PROMPT, conversationContext])
                    const txt = result.response.text()
                    if (txt && txt.trim().length > 0) {
                        reply = txt
                        break
                    }
                } catch (err) {
                    console.warn(`Model ${modelName} call:`, err)
                }
            }
        }

        if (!reply) {
            reply = generateSmartFallback(message)
        }

        return NextResponse.json({ reply })
    } catch (error) {
        console.error('Chat endpoint error:', error)
        return NextResponse.json({
            reply: generateSmartFallback('help')
        })
    }
}
