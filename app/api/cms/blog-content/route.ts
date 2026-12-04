import {
  makeListHandler,
  makeCreateHandler,
} from '@/lib/cms-handlers'
import { BlogContentSchema, CollectionNames } from '@/lib/cms-types'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export const GET = makeListHandler(CollectionNames.blogContent)
export const POST = makeCreateHandler({
  name: CollectionNames.blogContent,
  schema: BlogContentSchema,
})
