import { render, screen } from '@testing-library/react'
import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { describe, expect, it } from 'vitest'

import '@/i18n'
import { routeTree } from '@/routeTree.gen'
import shrines from '@json/data/json/shrines.json';

// Valid shrine and character, unknown shrine, unknown character

describe('Shrine character detail route', () => {
    it('Check route', () => {

    })
})