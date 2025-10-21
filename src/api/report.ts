import request from '@/utils/request'

export const getReportList = () => {
  return request.get('/report/list')
}
