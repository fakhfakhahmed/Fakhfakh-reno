import { useTranslation } from 'react-i18next'

export const useDirection = () => {
  const { i18n } = useTranslation()
  
  const isRTL = i18n.language === 'ar'
  const direction = isRTL ? 'rtl' : 'ltr'
  
  // Helper function to get appropriate spacing classes for RTL
  const getSpacingClass = (ltrClass, rtlClass = null) => {
    if (!rtlClass) {
      // Auto-reverse common spacing classes
      if (ltrClass.includes('ml-')) {
        rtlClass = ltrClass.replace('ml-', 'mr-')
      } else if (ltrClass.includes('mr-')) {
        rtlClass = ltrClass.replace('mr-', 'ml-')
      } else if (ltrClass.includes('pl-')) {
        rtlClass = ltrClass.replace('pl-', 'pr-')
      } else if (ltrClass.includes('pr-')) {
        rtlClass = ltrClass.replace('pr-', 'pl-')
      } else if (ltrClass.includes('left-')) {
        rtlClass = ltrClass.replace('left-', 'right-')
      } else if (ltrClass.includes('right-')) {
        rtlClass = ltrClass.replace('right-', 'left-')
      } else {
        rtlClass = ltrClass
      }
    }
    
    return isRTL ? rtlClass : ltrClass
  }
  
  // Helper function to get text alignment
  const getTextAlign = (defaultAlign = 'left') => {
    if (defaultAlign === 'left') return isRTL ? 'text-right' : 'text-left'
    if (defaultAlign === 'right') return isRTL ? 'text-left' : 'text-right'
    return `text-${defaultAlign}`
  }
  
  return {
    isRTL,
    direction,
    getSpacingClass,
    getTextAlign
  }
}
