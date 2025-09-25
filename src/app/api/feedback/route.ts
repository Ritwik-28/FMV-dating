import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Log the feedback (in production, you'd save to database)
    console.log('Feedback received:', {
      ...body,
      timestamp: new Date().toISOString(),
    })
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Simulate occasional errors for testing
    if (Math.random() < 0.1) {
      throw new Error('Simulated server error')
    }
    
    return NextResponse.json(
      { 
        success: true, 
        message: 'Feedback received successfully',
        id: `feedback_${Date.now()}`
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Feedback submission error:', error)
    
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to process feedback',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// Handle OPTIONS for CORS if needed
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}