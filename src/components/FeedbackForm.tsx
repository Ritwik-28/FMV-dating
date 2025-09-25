'use client'
import { useState } from 'react'
import { Send, Star, CheckCircle, AlertCircle } from 'lucide-react'
import { trackFormSubmit, getUTMParams } from '../utils/analytics'

interface FormData {
  name: string
  email: string
  feedback: string
  wouldPlay: string
  rating: number
}

interface FormErrors {
  feedback?: string
  wouldPlay?: string
  rating?: string
}

export default function FeedbackForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    feedback: '',
    wouldPlay: '',
    rating: 0
  })
  
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const handleRatingChange = (rating: number) => {
    setFormData(prev => ({ ...prev, rating }))
    if (errors.rating) {
      setErrors(prev => ({ ...prev, rating: undefined }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    
    if (!formData.feedback.trim()) {
      newErrors.feedback = 'Please share your thoughts with us'
    } else if (formData.feedback.trim().length < 10) {
      newErrors.feedback = 'Please provide more detailed feedback (at least 10 characters)'
    } else if (formData.feedback.trim().length > 500) {
      newErrors.feedback = 'Please keep feedback under 500 characters'
    }
    
    if (!formData.wouldPlay) {
      newErrors.wouldPlay = 'Please let us know if you\'d play the full game'
    }
    
    if (formData.rating === 0) {
      newErrors.rating = 'Please rate your experience'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // Prepare submission data with UTM parameters
      const submissionData = {
        ...formData,
        utm_params: getUTMParams(),
        timestamp: new Date().toISOString(),
        user_agent: navigator.userAgent,
        page_url: window.location.href,
      }
      
      // Mock API call - replace with actual endpoint
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      })
      
      if (!response.ok) {
        throw new Error('Failed to submit feedback')
      }
      
      setSubmitStatus('success')
      trackFormSubmit('feedback_form', true)
      
      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        feedback: '',
        wouldPlay: '',
        rating: 0
      })
      
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
      trackFormSubmit('feedback_form', false)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section 
      id="feedback-section"
      className="section-padding bg-gradient-to-b from-light-mint/20 to-pastel-pink/20"
      aria-labelledby="feedback-title"
    >
      <div className="container-custom max-w-3xl">
        <div className="text-center mb-12">
          <h2 
            id="feedback-title"
            className="fluid-text-4xl font-bold text-dark-brown mb-6 text-balance"
          >
            We'd Love to Hear From You
          </h2>
          
          <p className="fluid-text-xl text-warm-brown/80 text-pretty">
            Your feedback is invaluable in creating the perfect dating adventure. 
            Help us make Second Chance at Sunset Café unforgettable.
          </p>
        </div>

        <div className="card p-8 md:p-12">
          {submitStatus === 'success' && (
            <div className="mb-8 p-4 bg-success/10 border border-success/20 rounded-lg flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
              <p className="text-success font-medium">
                Thank you for your feedback! We truly appreciate your input and will use it to make our game even better.
              </p>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="mb-8 p-4 bg-error/10 border border-error/20 rounded-lg flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-error flex-shrink-0" />
              <p className="text-error font-medium">
                Oops! Something went wrong. Please try again, or reach out to us directly.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Name Field */}
              <div>
                <label 
                  htmlFor="name"
                  className="block text-sm font-medium text-dark-brown mb-2"
                >
                  Name <span className="text-warm-brown/60 text-xs">(optional)</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  autoComplete="name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-brown focus:border-transparent transition-colors"
                  placeholder="Your name"
                />
              </div>

              {/* Email Field */}
              <div>
                <label 
                  htmlFor="email"
                  className="block text-sm font-medium text-dark-brown mb-2"
                >
                  Email <span className="text-warm-brown/60 text-xs">(optional)</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  autoComplete="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-brown focus:border-transparent transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            {/* Feedback Textarea */}
            <div className="mb-6">
              <label 
                htmlFor="feedback"
                className="block text-sm font-medium text-dark-brown mb-2"
              >
                What did you like or dislike? <span className="text-error">*</span>
              </label>
              <textarea
                id="feedback"
                name="feedback"
                value={formData.feedback}
                onChange={handleInputChange}
                rows={4}
                minLength={10}
                maxLength={500}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-warm-brown focus:border-transparent transition-colors resize-vertical ${
                  errors.feedback ? 'border-error' : 'border-gray-300'
                }`}
                placeholder="Tell us about your experience with the demo, what caught your attention, what could be improved..."
                aria-describedby={errors.feedback ? 'feedback-error' : 'feedback-help'}
                required
              />
              {errors.feedback && (
                <p id="feedback-error" className="mt-1 text-sm text-error" role="alert">
                  {errors.feedback}
                </p>
              )}
              <p id="feedback-help" className="mt-1 text-sm text-warm-brown/60">
                {formData.feedback.length}/500 characters
              </p>
            </div>

            {/* Would Play Radio Buttons */}
            <div className="mb-6">
              <fieldset>
                <legend className="block text-sm font-medium text-dark-brown mb-3">
                  Would you play the full game? <span className="text-error">*</span>
                </legend>
                <div className="space-y-2">
                  {['Yes', 'No', 'Maybe'].map((option) => (
                    <label key={option} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="wouldPlay"
                        value={option}
                        checked={formData.wouldPlay === option}
                        onChange={handleInputChange}
                        className="mr-3 w-4 h-4 text-warm-brown border-gray-300 focus:ring-2 focus:ring-warm-brown"
                        required
                      />
                      <span className="text-dark-brown">{option}</span>
                    </label>
                  ))}
                </div>
                {errors.wouldPlay && (
                  <p className="mt-1 text-sm text-error" role="alert">
                    {errors.wouldPlay}
                  </p>
                )}
              </fieldset>
            </div>

            {/* Star Rating */}
            <div className="mb-8">
              <fieldset>
                <legend className="block text-sm font-medium text-dark-brown mb-3">
                  Rate your experience <span className="text-error">*</span>
                </legend>
                <div className="star-rating" role="radiogroup" aria-labelledby="rating-legend">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <label key={star} className="star-label">
                      <input
                        type="radio"
                        name="rating"
                        value={star}
                        checked={formData.rating === star}
                        onChange={() => handleRatingChange(star)}
                        className="star-input"
                        aria-label={`${star} star${star > 1 ? 's' : ''}`}
                        required
                      />
                      <Star 
                        className={`w-8 h-8 cursor-pointer transition-colors ${
                          star <= formData.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 hover:text-yellow-400'
                        }`}
                      />
                    </label>
                  ))}
                </div>
                {errors.rating && (
                  <p className="mt-1 text-sm text-error" role="alert">
                    {errors.rating}
                  </p>
                )}
              </fieldset>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed relative"
              aria-describedby="submit-help"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 mr-2 spinner" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  Submit Feedback
                </>
              )}
            </button>
            
            <p id="submit-help" className="mt-2 text-sm text-warm-brown/60 text-center">
              <span className="text-error">*</span> Required fields
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}