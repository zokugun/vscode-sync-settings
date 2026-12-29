import rewiremock from 'rewiremock';

interface RewiremockModuleUtils {
	getModuleName(module: NodeJS.Module | undefined): string;
	moduleCompare(a: NodeJS.Module | undefined, b: NodeJS.Module | undefined): boolean;
}

const moduleUtils = require('rewiremock/lib/utils/modules') as RewiremockModuleUtils;
const rewiremockModule = require('rewiremock/lib/module') as RewiremockModuleUtils;
const getModuleName = moduleUtils.getModuleName;
const moduleCompare = moduleUtils.moduleCompare;

moduleUtils.getModuleName = (module) => module ? getModuleName(module) : '';
moduleUtils.moduleCompare = (a, b) => a === b || (!!a && !!b && moduleCompare(a, b));
rewiremockModule.getModuleName = moduleUtils.getModuleName;
rewiremockModule.moduleCompare = moduleUtils.moduleCompare;

export default rewiremock;
