import HPro from "src/@types"

export interface HCLI {
	cod?: HPro.integer
	raz?: HPro.string
	fan?: HPro.string
	cad?: HPro.string

	cep?: HPro.string
	est?: HPro.string
	cid?: HPro.string
	bai?: HPro.string
	end?: HPro.string
	coe?: HPro.string
	nue?: HPro.string
	tel?: HPro.string
	cel?: HPro.string
	pes?: HPro.string

	cpf?: HPro.string
	cpj?: HPro.string
	cpx?: HPro.string

	nat?: HPro.integer
}


export interface HNAT{
	cod?: HPro.integer
	des?: HPro.string
}

export interface HCLP {
	emp?: HPro.integer
	cli?: HPro.integer
	mat?: HPro.integer

	pve?: HPro.float

	ini?: HPro.date
	fim?: HPro.date
}

export interface HCPA {
	cod?: HPro.integer
	des?: HPro.string
	aju?: HPro.string
	lib?: HPro.string
	ope?: HPro.string
	ref?: HPro.string

	num?: HPro.integer
	d01?: HPro.integer
	d02?: HPro.integer
	d03?: HPro.integer
	d04?: HPro.integer
	d05?: HPro.integer
	d06?: HPro.integer
	d07?: HPro.integer
	d08?: HPro.integer
	d09?: HPro.integer
	d10?: HPro.integer
	d11?: HPro.integer
	d12?: HPro.integer
	d13?: HPro.integer
	d14?: HPro.integer
	d15?: HPro.integer
	d16?: HPro.integer
	d17?: HPro.integer
	d18?: HPro.integer
	d19?: HPro.integer
	d20?: HPro.integer
	d21?: HPro.integer
	d22?: HPro.integer
	d23?: HPro.integer
	d24?: HPro.integer

	esp?: HPro.string

	p01?: HPro.float
	p02?: HPro.float
	p03?: HPro.float
	p04?: HPro.float
	p05?: HPro.float
	p06?: HPro.float
	p07?: HPro.float
	p08?: HPro.float
	p09?: HPro.float
	p10?: HPro.float
	p11?: HPro.float
	p12?: HPro.float
	p13?: HPro.float
	p14?: HPro.float
	p15?: HPro.float
	p16?: HPro.float
	p17?: HPro.float
	p18?: HPro.float
	p19?: HPro.float
	p20?: HPro.float
	p21?: HPro.float
	p22?: HPro.float
	p23?: HPro.float
	p24?: HPro.float
}

export interface HIVE {
	emp?: HPro.integer
	num?: HPro.string
	seq?: HPro.integer

	pre?: HPro.float
	tab?: HPro.float
	qtd?: HPro.float
	sal?: HPro.float
	dsc?: HPro.float
	tot?: HPro.float

	mat?: HPro.integer
	matdes?: HPro.string
	matref?: HPro.string
	matuni?: HPro.string
	matsal?: HPro.float
}

export interface HMAT {
	cod?: HPro.integer
	des?: HPro.string
	ref?: HPro.string
	uni?: HPro.string
	sal?: HPro.float
}

export interface HMUI {
	cod?: HPro.integer
	uf?: HPro.string
	cid?: HPro.string
}

export interface HPCE {
	emp?: HPro.integer
	tab?: HPro.integer
	mat?: HPro.integer
	est?: HPro.string
	fob?: HPro.float
	cifcap?: HPro.float
	cifint?: HPro.float
}

export interface HPEV {
	emp?: HPro.integer
	num?: HPro.string
	dat?: HPro.string
	fco?: HPro.string
	ori?: HPro.string
	empraz?: HPro.string
	obs?: HPro.string
	hor?: HPro.string
	tot?: HPro.float
	cli?: HPro.integer
	clides?: HPro.string
	ven?: HPro.integer
	vendes?: HPro.string
	cpa?: HPro.integer
	cpades?: HPro.string
	cpaesp?: HPro.string
	tab?: HPro.integer
	tabdes?: HPro.string
	sit?: HPro.string
}

export interface HPRE {
	emp?: HPro.integer
	mat?: HPro.integer
	pve?: HPro.float
}

export interface HTAC {
	cli?: HPro.integer
	tab?: HPro.integer
	emp?: HPro.integer
	des?: HPro.string
}

export interface HTAB {
	cod?: HPro.integer
	des?: HPro.string
	ide?: HPro.string
	var?: HPro.string
	ini?: HPro.string
	fim?: HPro.string
	emp?: HPro.integer
	per?: HPro.float
}

export interface HUFS {
	sig?: HPro.string
	nom?: HPro.string
}

export interface HSYS {
	usr?: HPro.string
	var?: HPro.string
	des?: HPro.string
	val?: HPro.string
}

export interface HEMPPER {
	cod?: HPro.integer
	raz?: HPro.string
}
