export const digestQueueName = {
  name: 'DIGEST_QUEUE', // 消息队列名称
  task: {
    emailDigest: 'EMAIL_DIGEST_TASK', // 邮件任务
    everyDayDigest: 'EVERY_DAY_DIGEST_TASK', // 每日任务
  }
}