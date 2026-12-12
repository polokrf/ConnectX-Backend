import ejs from 'ejs';
import path from 'path';

const renderEmailTemplate = async (
  templateName: string,
  data: Record<string, unknown>,
) => {
  const templatePath = path.join(
    process.cwd(),
    'src/templates/email',
    `${templateName}.ejs`,
  );

  return ejs.renderFile(templatePath, data);
};

export default renderEmailTemplate;
