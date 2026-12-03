import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { Flip } from 'gsap/Flip'
import { CustomEase } from 'gsap/CustomEase'

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, CustomEase)

CustomEase.create('magic', '0.33, 0, 0, 1')
CustomEase.create('base.inOut', '0.46, 0.03, 0.12, 1')

export { gsap, ScrollTrigger, SplitText, Flip }
