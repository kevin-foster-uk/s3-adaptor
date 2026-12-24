// Uses the real presigner: signing is local, so no request leaves the machine.
import { S3Adapter } from './S3Adapter'

const adapter = new S3Adapter({
  region: 'us-east-1',
  credentials: { accessKeyId: 'test-key', secretAccessKey: 'test-secret' },
})

const signedHeaders = (url: string) =>
  new URL(url).searchParams.get('X-Amz-SignedHeaders')?.split(';')

describe('S3Adapter upload URL signing', () => {
  it('signs the content type, so an upload cannot declare another one', async () => {
    const url = await adapter.getSignedUrl({
      Bucket: 'b',
      Key: 'k',
      operation: 'put',
      ContentType: 'image/png',
    })

    expect(signedHeaders(url)).toContain('content-type')
  })

  it('leaves the content type unsigned when none is given', async () => {
    const url = await adapter.getSignedUrl({ Bucket: 'b', Key: 'k', operation: 'put' })

    expect(signedHeaders(url)).not.toContain('content-type')
  })
})
