import type { Component } from 'solid-js'
import AccordionDemo  from './AccordionDemo'
import AlertsDemo     from './AlertsDemo'
import ButtonDemo     from './ButtonDemo'
import CardDemo       from './CardDemo'
import DropdownDemo   from './DropdownDemo'
import GradientTextDemo from './GradientTextDemo'
import ModalDemo      from './ModalDemo'
import SectionDemo    from './SectionDemo'
import SelectionDemo  from './SelectionDemo'
import SpacingDemo    from './SpacingDemo'
import TableDemo      from './TableDemo'
import TypographyDemo from './TypographyDemo'

export const demoRegistry: Record<string, Component> = {
  accordion:        AccordionDemo,
  alerts:           AlertsDemo,
  button:           ButtonDemo,
  card:             CardDemo,
  dropdown:         DropdownDemo,
  'gradient-text':  GradientTextDemo,
  modal:            ModalDemo,
  section:          SectionDemo,
  selection:        SelectionDemo,
  spacing:          SpacingDemo,
  table:            TableDemo,
  typography:       TypographyDemo,
}
