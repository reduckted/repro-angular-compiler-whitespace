import {
    AbsoluteSourceSpan,
    ASTWithSource,
    ParsedTemplate,
    parseTemplate,
    PropertyRead,
    TmplAstBoundAttribute,
    TmplAstElement,
} from '@angular/compiler';

highlightInputValue('<a [b]="c"></a>');
highlightInputValue('<a [b]=" c"></a>');
highlightInputValue('<a [b]="  c"></a>');
highlightInputValue('<a [b]="   c"></a>');
highlightInputValue('<a [b]="    c"></a>');

function highlightInputValue(template: string): void {
    let result = parseTemplate(template, '');
    let span = getAttributeValueSpan(result);
    console.log(template);
    console.log(
        '_'.repeat(span.start) +
            '^'.repeat(span.end - span.start) +
            '_'.repeat(template.length - span.end) +
            ' : ' +
            span.start +
            '-' +
            span.end
    );
    console.log();
}

function getAttributeValueSpan(result: ParsedTemplate): AbsoluteSourceSpan {
    if (
        Array.isArray(result.nodes) &&
        result.nodes[0] instanceof TmplAstElement &&
        result.nodes[0].inputs[0] instanceof TmplAstBoundAttribute &&
        result.nodes[0].inputs[0].value instanceof ASTWithSource &&
        result.nodes[0].inputs[0].value.ast instanceof PropertyRead
    ) {
        return result.nodes[0].inputs[0].value.ast.sourceSpan;
    }

    throw new Error('Could not find attribute value.');
}
