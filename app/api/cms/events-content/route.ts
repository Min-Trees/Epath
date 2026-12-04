import {
  makeListHandler,
  makeCreateHandler,
} from '@/lib/cms-handlers'
import { EventsContentSchema, CollectionNames } from '@/lib/cms-types'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export const GET = makeListHandler(CollectionNames.eventsContent)
export const POST = makeCreateHandler({
  name: CollectionNames.eventsContent,
  schema: EventsContentSchema,
})
