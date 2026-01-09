import { post } from '@/utils/request'

export async function queryProse(): Promise<any> {
  return post('/prose')
}
