import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json(
        { message: 'Email is required' },
        { status: 400 }
      )
    }

    // Check if user exists
    const typed = String(email).trim()
    const user =
      (await prisma.user.findUnique({ where: { email: typed } })) ??
      (await prisma.user.findUnique({ where: { email: typed.toLowerCase() } }))

    if (!user) {
      // Don't reveal if user exists or not for security
      return NextResponse.json(
        { message: 'If an account with that email exists, we sent a reset link.' },
        { status: 200 }
      )
    }

    // Generate reset token
    const token = crypto.randomBytes(32).toString('hex')
    const expires = new Date(Date.now() + 3600000) // 1 hour from now

    // Save reset token
    await prisma.passwordResetToken.create({
      data: {
        email: user.email,
        token,
        expires,
        userId: user.id,
      }
    })

    // Send email (if configured)
    const env = process.env
    const host = env.EMAIL_SERVER_HOST || env.SMTP_HOST
    const mailUser = env.EMAIL_SERVER_USER || env.SMTP_USER
    if (!host || !mailUser) {
      console.error('Password reset requested, but no email server is configured')
    } else {
      try {
        const transporter = nodemailer.createTransport({
          host,
          port: parseInt(env.EMAIL_SERVER_PORT || env.SMTP_PORT || '587'),
          secure: false,
          auth: {
            user: mailUser,
            pass: env.EMAIL_SERVER_PASSWORD || env.SMTP_PASSWORD,
          },
        })

        const resetUrl = `${env.APP_URL || env.NEXTAUTH_URL}/app/auth/reset-password?token=${token}`

        await transporter.sendMail({
          from: env.EMAIL_FROM || env.SMTP_FROM,
          to: user.email,
          subject: 'Password Reset Request - Field Health Systems',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2>Password Reset Request</h2>
              <p>You requested a password reset for your Field Health Systems account.</p>
              <p>Click the link below to reset your password:</p>
              <a href="${resetUrl}" style="display: inline-block; background-color: #059669; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Reset Password</a>
              <p>This link will expire in 1 hour.</p>
              <p>If you didn't request this reset, please ignore this email.</p>
            </div>
          `,
        })
      } catch (emailError) {
        console.error('Email sending failed:', emailError)
        // Continue anyway - token is saved in database
      }
    }

    return NextResponse.json(
      { message: 'If an account with that email exists, we sent a reset link.' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Password reset error:', error)
    return NextResponse.json(
      { message: 'An error occurred. Please try again.' },
      { status: 500 }
    )
  }
}