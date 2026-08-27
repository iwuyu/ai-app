import { ChatDeepSeek } from '@langchain/deepseek';
import { ConfigService } from '@nestjs/config';
import { PostgresSaver } from '@langchain/langgraph-checkpoint-postgres';

// 1. deepseek初始化
export const createDeepseek = () => {
  const configService = new ConfigService();
  return new ChatDeepSeek({
    apiKey: configService.get<string>('DEEPSEEK_API_KEY'), // 从环境变量获取api key
    model: configService.get<string>('DEEPSEEK_API_MODEL'), // 从环境变量获取模型
    temperature: 1.3, // 温度 1.3（通用对话 + 翻译）
    maxTokens: 4396, // 最大token限制
    streaming: true // 开启流式输出
  });
}

// 2. deepseekReasoner初始化
export const createDeepseekReasoner = () => {
  const configService = new ConfigService();
  return new ChatDeepSeek({
    apiKey: configService.get<string>('DEEPSEEK_API_KEY'), // 从环境变量获取api key
    model: configService.get<string>('DEEPSEEK_REASONER_API_MODEL'), // 从环境变量获取模型
    temperature: 1.3, // 温度 1.3（通用对话 + 翻译）
    maxTokens: 18000, // 最大token限制
    streaming: true // 开启流式输出
  });
}

// 3. 初始化checkpoint
export const createCheckpoint = async () => {
  const configService = new ConfigService();
  const checkpointer = PostgresSaver.fromConnString(configService.get<string>('AI_DATABASE_URL')!);
  await checkpointer.setup();
  return checkpointer;
}

// 4. 初始化博查
export const createBochaSeach = async (query: string, count: number = 10) => {
  const configService = new ConfigService();
  
  const result = await fetch(`${configService.get<string>('BOCHA_SEARCH_URL')}`, {
    method: 'POST',
    headers:{
      'Authorization': `Bearer ${configService.get<string>('BOCHA_API_KEY')}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      query, // 搜索关键词
      count, // 查询数量
      summary: true, // 是否返回摘要
    })
  })

  const { data } = await result.json();

  const values = data.webPages.value;
  const prompt = values.map(item => `
    标题：${item.name}
    链接：${item.url}
    摘要：${item?.summary.replace(/\n/g, '') ?? ''}
    网站名称：${item.siteName}
    网站logo：${item.siteIcon}
    发布时间：${item.dateLastCrawled}
  `).join('\n');

  return prompt;
}
