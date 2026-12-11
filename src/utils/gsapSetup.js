import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { Physics2DPlugin } from 'gsap/Physics2DPlugin'
import { CustomEase } from 'gsap/CustomEase'
import { CustomWiggle } from 'gsap/CustomWiggle'

gsap.registerPlugin(
  Draggable,
  InertiaPlugin,
  MorphSVGPlugin,
  DrawSVGPlugin,
  ScrambleTextPlugin,
  Physics2DPlugin,
  CustomEase,
  CustomWiggle
)

CustomWiggle.create('machineShake', {
  wiggles: 8,
  type: 'easeOut',
})

export { gsap, Draggable, InertiaPlugin }
