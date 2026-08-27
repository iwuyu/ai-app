// pnpm add tsx -D  # 没装tsx的话需要先安装tsx
// pnpm prisma db seed  # 运行种子文件

import { PrismaClient } from '../libs/shared/src/generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import * as Minio from 'minio'
import fs from 'node:fs'
import 'dotenv/config'

const data = [
  {
    name: '高考单词',
    value: 'gk',
    description: '覆盖高考大纲核心词汇，按考频与题型分类，助力考前冲刺提分。',
    teacher: '小余同学',
    url: '',
    price: 100,
  },
  {
    name: '中考单词',
    value: 'zk',
    description: '紧扣中考考纲，初中三年词汇一站式掌握，打好英语基础。',
    teacher: '小满zs',
    url: '',
    price: 35,
  },
  {
    name: 'GRE单词',
    value: 'gre',
    description: 'GRE 核心词汇与同反义词拓展，适合留学备考与高阶阅读。',
    teacher: '初心哥',
    url: '',
    price: 80,
  },
  {
    name: '托福词汇',
    value: 'toefl',
    description: '托福听说读写高频词 + 学术场景词汇，提升备考效率。',
    teacher: '枫竹',
    url: '',
    price: 80000,
  },
  {
    name: '雅思词汇',
    value: 'ielts',
    description: '雅思考试常考词汇与同义替换，兼顾移民与留学需求。',
    teacher: 'ouka',
    url: '',
    price: 7000,
  },
  {
    name: '大学英语六级单词',
    value: 'cet6',
    description: '六级大纲词汇与真题高频词，配合阅读与写作场景记忆。',
    teacher: '章政',
    url: '',
    price: 5,
  },
  {
    name: '大学英语四级单词',
    value: 'cet4',
    description: '四级核心词汇与考点搭配，适合在校生系统备考。',
    teacher: '小余同学',
    url: '',
    price: 8,
  },
  {
    name: '考研单词',
    value: 'ky',
    description: '考研英语一/二通用词汇，结合真题与长难句场景记忆。',
    teacher: '远方',
    url: '',
    price: 9.99,
  }
]

const main = async () => {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({
      connectionString: process.env.DATABASE_URL,
    }),
  })
  await prisma.$connect()
  console.log('数据库连接成功')
  const bucketName = 'course'
  const minioClient = new Minio.Client({
    endPoint: process.env.MINIO_ENDPOINT!,
    port: Number(process.env.MINIO_PORT!),
    useSSL: !!Number(process.env.MINIO_USE_SSL!),
    accessKey: process.env.MINIO_ACCESS_KEY!,
    secretKey: process.env.MINIO_SECRET_KEY!,
  })
  const exists = await minioClient.bucketExists(bucketName)
  if (!exists) {
    await minioClient.makeBucket(bucketName)
    console.log('创建成功')
  }
  // 创建成功后，连接Minio
  await minioClient.setBucketPolicy(bucketName, JSON.stringify({
    "Version": "2012-10-17", // 策略语言版本，类似于http版本 例：http1.1，http2.0；这个值固定即可
    "Statement": [
      {
        "Sid": "CourseReadObject", // 给这个规则去一个名字 可自定义
        "Effect": "Allow", // Allow:允许访问，Deny:拒绝访问
        "Principal": "*", // 任何用户都可以访问
        "Action": "s3:GetObject", // 允许浏览器获取对象
        "Resource": `arn:aws:s3:::${bucketName}/*` // 允许访问桶中的所有对象
      }
    ]
  }));
  for (const item of data) {
    const file = fs.readFileSync(`./prisma/assets/${item.value}.png`)
    await minioClient.putObject(bucketName, `${item.value}.png`, file, file.length), {
      "ContentType": "image/png",
    }
    await prisma.course.create({
      data: {
        name: item.name,
        value: item.value,
        description: item.description,
        teacher: item.teacher,
        url: `/${bucketName}/${item.value}.png`,
        price: item.price,
      },
    })
    console.log(`${item.name}.png 上传成功`)
  }
  await prisma.$disconnect()
  console.log('数据库连接已断开')
}

main()