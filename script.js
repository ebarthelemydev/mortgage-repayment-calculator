const $form = document.querySelector("form");
let $DivResult = document.querySelector(".mortgage-result");
const $section = document.querySelector(".mortgage");

function CreateResultat(textH1, textH4) {
	const $div = document.createElement("div");
	const $h4Result = document.createElement("h4");
	const $pResult = document.createElement("p");

	$h4Result.textContent = "Your Result";
	$pResult.textContent =
		"Your results are shown below based on the information you provided. To adjust the results, edit the form and click “calculate repayments” again.";
	$div.appendChild($h4Result);
	$div.appendChild($pResult);

	const $divRes = document.createElement("div");
	const $pRes = document.createElement("p");
	const $h1Res = document.createElement("h1");
	const $hrRes = document.createElement("hr");
	const $p2Res = document.createElement("p");
	const $h4Res = document.createElement("h4");

	$pRes.textContent = "Your monthly repayments";
	$h1Res.textContent = textH1 ;
    $p2Res.textContent = "Total you'll repay over the term";
    $h4Res.textContent = textH4;

    $divRes.appendChild($pRes);
    $divRes.appendChild($h1Res);
    $divRes.appendChild($hrRes);
    $divRes.appendChild($p2Res);
    $divRes.appendChild($h4Res);
    
	return $div;
}

$form.addEventListener("submit", (e) => {
	e.preventDefault();
	const data = new FormData($form);
	const term = data.get("term");
	const amount = data.get("amount");
	const rate = data.get("rate");
	$DivResult.remove();

	const $divRes = CreateResultat("1", "2", "3");
	$section.appendChild($divRes);
});
