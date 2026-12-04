import {
  makeUpdateHandler,
  makeDeleteHandler,
} from '@/lib/cms-handlers'
import { BlogContentSchema, CollectionNames } from '@/lib/cms-types'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export const PATCH = makeUpdateHandler({
  name: CollectionNames.blogContent,
  schema: BlogContentSchema,
})
export const DELETE = makeDeleteHandler(CollectionNames.blogContent)
