import {
  makeUpdateHandler,
  makeDeleteHandler,
} from '@/lib/cms-handlers'
import { EventsContentSchema, CollectionNames } from '@/lib/cms-types'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export const PATCH = makeUpdateHandler({
  name: CollectionNames.eventsContent,
  schema: EventsContentSchema,
})
export const DELETE = makeDeleteHandler(CollectionNames.eventsContent)
